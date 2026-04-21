import { useEffect, useState } from 'react';
import Alert from '../components/Alert.jsx';
import { productService } from '../services/productService.js';
import { useAuth } from '../services/authContext.jsx';

const emptyProduct = { name: '', description: '', price: '', stockQuantity: '', categoryId: '' };

export default function Products() {
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [categoryName, setCategoryName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    const [productData, categoryData] = await Promise.all([productService.getAll(), productService.categories()]);
    setProducts(productData);
    setCategories(categoryData);
  };

  useEffect(() => {
    load().catch((err) => setError(err.response?.data?.message || 'Unable to load products'));
  }, []);

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const save = async (event) => {
    event.preventDefault();
    setError('');
    const payload = {
      ...form,
      price: Number(form.price),
      stockQuantity: Number(form.stockQuantity),
      categoryId: form.categoryId ? Number(form.categoryId) : null
    };
    try {
      if (editingId) await productService.update(editingId, payload);
      else await productService.create(payload);
      setForm(emptyProduct);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save product');
    }
  };

  const edit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description || '',
      price: product.price,
      stockQuantity: product.stockQuantity,
      categoryId: product.categoryId || ''
    });
  };

  const createCategory = async (event) => {
    event.preventDefault();
    if (!categoryName.trim()) return;
    await productService.createCategory({ name: categoryName.trim() });
    setCategoryName('');
    await load();
  };

  const remove = async (id) => {
    await productService.remove(id);
    await load();
  };

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="app-card p-3">
          <h2 className="h4">{editingId ? 'Edit product' : 'Add product'}</h2>
          <Alert message={error} />
          <form onSubmit={save}>
            <input className="form-control mb-2" name="name" placeholder="Name" value={form.name} onChange={update} required disabled={!isAdmin} />
            <textarea className="form-control mb-2" name="description" placeholder="Description" value={form.description} onChange={update} disabled={!isAdmin} />
            <input className="form-control mb-2" type="number" min="0.01" step="0.01" name="price" placeholder="Price" value={form.price} onChange={update} required disabled={!isAdmin} />
            <input className="form-control mb-2" type="number" min="0" name="stockQuantity" placeholder="Stock quantity" value={form.stockQuantity} onChange={update} required disabled={!isAdmin} />
            <select className="form-select mb-3" name="categoryId" value={form.categoryId} onChange={update} disabled={!isAdmin}>
              <option value="">No category</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
            <button className="btn btn-primary w-100" disabled={!isAdmin}>{editingId ? 'Update' : 'Create'}</button>
          </form>
          <form className="d-flex gap-2 mt-3" onSubmit={createCategory}>
            <input className="form-control" placeholder="New category" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} disabled={!isAdmin} />
            <button className="btn btn-outline-secondary" disabled={!isAdmin}>Add</button>
          </form>
          {!isAdmin && <p className="small text-muted mt-3 mb-0">Only ADMIN users can modify products.</p>}
        </div>
      </div>
      <div className="col-lg-8">
        <div className="app-card p-3">
          <h1 className="h3 mb-3">Products</h1>
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.categoryName || '-'}</td>
                    <td>Rs. {Number(product.price).toFixed(2)}</td>
                    <td>{product.stockQuantity}</td>
                    <td className="text-end">
                      <button className="btn btn-outline-primary btn-sm me-2" onClick={() => edit(product)} disabled={!isAdmin}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => remove(product.id)} disabled={!isAdmin}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
