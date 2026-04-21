export default function ProductCard({ product, onAdd }) {
  return (
    <div className="app-card p-3 h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-start gap-2">
        <h5 className="mb-1">{product.name}</h5>
        <span className="badge text-bg-light">{product.categoryName || 'General'}</span>
      </div>
      <p className="text-muted small flex-grow-1">{product.description || 'No description provided.'}</p>
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <div className="fw-bold">Rs. {Number(product.price).toFixed(2)}</div>
          <div className="small text-muted">{product.stockQuantity} in stock</div>
        </div>
        <button className="btn btn-primary btn-sm" disabled={product.stockQuantity <= 0} onClick={() => onAdd(product)}>Add</button>
      </div>
    </div>
  );
}
