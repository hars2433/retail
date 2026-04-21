import { useEffect, useState } from 'react';
import Alert from '../components/Alert.jsx';
import { orderService } from '../services/orderService.js';

export default function Home() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    orderService.dashboard()
      .then(setSummary)
      .catch((err) => setError(err.response?.data?.message || 'Unable to load dashboard'));
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h2 mb-1">Dashboard</h1>
          <p className="text-muted mb-0">Live retail totals from the backend API.</p>
        </div>
      </div>
      <Alert message={error} />
      <div className="row g-3">
        {[
          ['Products', summary?.productCount ?? 0],
          ['Customers', summary?.customerCount ?? 0],
          ['Orders', summary?.orderCount ?? 0],
          ['Revenue', `Rs. ${Number(summary?.revenue ?? 0).toFixed(2)}`]
        ].map(([label, value]) => (
          <div className="col-md-3" key={label}>
            <div className="app-card metric p-3">
              <div className="text-muted">{label}</div>
              <div className="metric-value">{value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
