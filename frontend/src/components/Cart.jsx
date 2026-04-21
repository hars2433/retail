export default function Cart({ cart, onQuantity, onRemove }) {
  const total = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  if (cart.length === 0) {
    return <div className="text-muted">Cart is empty.</div>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-sm">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.productId}>
              <td>{item.name}</td>
              <td>Rs. {Number(item.price).toFixed(2)}</td>
              <td>
                <input
                  className="form-control form-control-sm"
                  style={{ width: 80 }}
                  type="number"
                  min="1"
                  max={item.stockQuantity}
                  value={item.quantity}
                  onChange={(event) => onQuantity(item.productId, Number(event.target.value))}
                />
              </td>
              <td>Rs. {(Number(item.price) * item.quantity).toFixed(2)}</td>
              <td><button className="btn btn-outline-danger btn-sm" onClick={() => onRemove(item.productId)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th colSpan="3">Grand total</th>
            <th>Rs. {total.toFixed(2)}</th>
            <th></th>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
