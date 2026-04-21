import { useEffect, useState } from 'react';
import Alert from '../components/Alert.jsx';
import { customerService } from '../services/customerService.js';

const emptyCustomer = { name: '', email: '', phone: '', address: '' };

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(emptyCustomer);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = () => customerService.getAll().then(setCustomers);

  useEffect(() => {
    load().catch((err) => setError(err.response?.data?.message || 'Unable to load customers'));
  }, []);

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const save = async (event) => {
    event.preventDefault();
    setError('');
    try {
      if (editingId) await customerService.update(editingId, form);
      else await customerService.create(form);
      setForm(emptyCustomer);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save customer');
    }
  };

  const edit = (customer) => {
    setEditingId(customer.id);
    setForm(customer);
  };

  const remove = async (id) => {
    await customerService.remove(id);
    await load();
  };

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="app-card p-3">
          <h2 className="h4">{editingId ? 'Edit customer' : 'Add customer'}</h2>
          <Alert message={error} />
          <form onSubmit={save}>
            <input className="form-control mb-2" name="name" placeholder="Name" value={form.name} onChange={update} required />
            <input className="form-control mb-2" type="email" name="email" placeholder="Email" value={form.email} onChange={update} required />
            <input className="form-control mb-2" name="phone" placeholder="Phone" value={form.phone} onChange={update} required />
            <textarea className="form-control mb-3" name="address" placeholder="Address" value={form.address} onChange={update} required />
            <button className="btn btn-primary w-100">{editingId ? 'Update' : 'Create'}</button>
          </form>
        </div>
      </div>
      <div className="col-lg-8">
        <div className="app-card p-3">
          <h1 className="h3 mb-3">Customers</h1>
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th></th></tr></thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id}>
                    <td>{customer.name}</td>
                    <td>{customer.email}</td>
                    <td>{customer.phone}</td>
                    <td className="text-end">
                      <button className="btn btn-outline-primary btn-sm me-2" onClick={() => edit(customer)}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => remove(customer.id)}>Delete</button>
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
