// Shows the list. It only displays data; the parent decides what Edit/Delete do.
export default function ProductTable({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return <p className="empty">No products yet. Add your first one using the form.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th className="num">Price</th>
            <th className="num">Quantity</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td className="num">{Number(p.price).toFixed(2)}</td>
              <td className="num">{p.quantity}</td>
              <td className="row-actions">
                <button onClick={() => onEdit(p)}>Edit</button>
                <button className="danger" onClick={() => onDelete(p.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
