import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/Alert.jsx';
import { useAuth } from '../services/authContext.jsx';

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: 'admin@retail.local', password: 'admin123', role: 'ADMIN' });
  const [error, setError] = useState('');

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-5">
        <div className="app-card p-4">
          <h2 className="mb-1">{mode === 'login' ? 'Login' : 'Create account'}</h2>
          <p className="text-muted">Demo admin: admin@retail.local / admin123</p>
          <Alert message={error} />
          <form onSubmit={submit}>
            {mode === 'register' && (
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input className="form-control" name="name" value={form.name} onChange={update} required minLength="2" />
              </div>
            )}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" name="email" value={form.email} onChange={update} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input className="form-control" type="password" name="password" value={form.password} onChange={update} required minLength="6" />
            </div>
            {mode === 'register' && (
              <div className="mb-3">
                <label className="form-label">Role</label>
                <select className="form-select" name="role" value={form.role} onChange={update}>
                  <option value="USER">USER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
            )}
            <button className="btn btn-primary w-100" type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
          </form>
          <button className="btn btn-link w-100 mt-3" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Need an account?' : 'Already have an account?'}
          </button>
        </div>
      </div>
    </div>
  );
}
