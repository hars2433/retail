import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/authContext.jsx';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white">
      <div className="container">
        <NavLink className="navbar-brand fw-bold text-success" to="/">Retail Billing</NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          {user && (
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><NavLink className="nav-link" to="/">Dashboard</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/products">Products</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/customers">Customers</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/checkout">Checkout</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/orders">Orders</NavLink></li>
            </ul>
          )}
          <div className="d-flex align-items-center gap-3">
            {user ? (
              <>
                <span className="small text-muted">{user.name} <span className="badge badge-role">{isAdmin ? 'ADMIN' : 'USER'}</span></span>
                <button className="btn btn-outline-secondary btn-sm" onClick={onLogout}>Logout</button>
              </>
            ) : (
              <NavLink className="btn btn-primary btn-sm" to="/login">Login</NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
