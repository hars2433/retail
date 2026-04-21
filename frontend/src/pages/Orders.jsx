import { useEffect, useState } from 'react';
import Alert from '../components/Alert.jsx';
import { orderService } from '../services/orderService.js';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  const load = () => orderService.getAll().then(setOrders);

  useEffect(() => {
    load().catch((err) => setError(err.response?.data?.message || 'Unable to load orders'));
  }, []);

  const status = async (id, value) => {
    await orderService.updateStatus(id, value);
    await load();
  };

  return (
    <div>
      <h1 className="h3 mb-3">Orders and invoices</h1>
      <Alert message={error} />
      <div className="app-card p-3">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Invoice</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{new Date(order.orderDate).toLocaleString()}</td>
                  <td>
                    {order.items.map((item) => (
                      <div key={item.id} className="small">{item.productName} x {item.quantity}</div>
                    ))}
                  </td>
                  <td>Rs. {Number(order.totalAmount).toFixed(2)}</td>
                  <td>
                    <select className="form-select form-select-sm" value={order.status} onChange={(event) => status(order.id, event.target.value)}>
                      <option value="PENDING">PENDING</option>
                      <option value="PAID">PAID</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                  <td>{order.invoice ? `#${order.invoice.id}` : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
