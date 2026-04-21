import { useEffect, useState } from 'react';
import Alert from '../components/Alert.jsx';
import Cart from '../components/Cart.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { customerService } from '../services/customerService.js';
import { orderService } from '../services/orderService.js';
import { productService } from '../services/productService.js';

export default function Checkout() {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [cart, setCart] = useState([]);
  const [invoice, setInvoice] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    const [productData, customerData] = await Promise.all([productService.getAll(), customerService.getAll()]);
    setProducts(productData);
    setCustomers(customerData);
    if (!customerId && customerData[0]) setCustomerId(customerData[0].id);
  };

  useEffect(() => {
    load().catch((err) => setError(err.response?.data?.message || 'Unable to load checkout data'));
  }, []);

  const add = (product) => {
    setCart((items) => {
      const existing = items.find((item) => item.productId === product.id);
      if (existing) {
        return items.map((item) => item.productId === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stockQuantity) } : item);
      }
      return [...items, { productId: product.id, name: product.name, price: product.price, stockQuantity: product.stockQuantity, quantity: 1 }];
    });
  };

  const quantity = (productId, value) => {
    setCart((items) => items.map((item) => item.productId === productId ? { ...item, quantity: Math.max(1, Math.min(value || 1, item.stockQuantity)) } : item));
  };

  const remove = (productId) => setCart((items) => items.filter((item) => item.productId !== productId));

  const placeOrder = async () => {
    setError('');
    setInvoice(null);
    if (!customerId) {
      setError('Select a customer');
      return;
    }
    if (cart.length === 0) {
      setError('Add at least one product');
      return;
    }
    try {
      const order = await orderService.place({
        customerId: Number(customerId),
        items: cart.map((item) => ({ productId: item.productId, quantity: item.quantity }))
      });
      setInvoice(order);
      setCart([]);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order');
    }
  };

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <h1 className="h3 mb-3">Checkout</h1>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} onAdd={add} />)}
        </div>
      </div>
      <div className="col-lg-4">
        <div className="app-card p-3 position-sticky" style={{ top: 20 }}>
          <h2 className="h4">Cart</h2>
          <Alert message={error} />
          <label className="form-label">Customer</label>
          <select className="form-select mb-3" value={customerId} onChange={(event) => setCustomerId(event.target.value)}>
            {customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.name}</option>)}
          </select>
          <Cart cart={cart} onQuantity={quantity} onRemove={remove} />
          <button className="btn btn-primary w-100 mt-3" onClick={placeOrder}>Generate invoice</button>
          {invoice && (
            <div className="alert alert-success mt-3 mb-0">
              Invoice #{invoice.invoice?.id} created for order #{invoice.id}: Rs. {Number(invoice.totalAmount).toFixed(2)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
