import { useEffect, useState } from "react";

const EMPTY = { name: "", price: "", quantity: "" };

// Form used for both "Add" and "Edit". If `editing` has a product, we are in edit mode.
export default function ProductForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  // When the user clicks Edit, fill the form with that product's values.
  useEffect(() => {
    setForm(editing ?? EMPTY);
  }, [editing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the browser from reloading the page
    onSave({
      name: form.name.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editing ? "Edit product" : "Add product"}</h2>

      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>

      <label>
        Price
        <input
          name="price"
          type="number"
          step="0.01"
          min="0.01"
          value={form.price}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Quantity
        <input
          name="quantity"
          type="number"
          min="0"
          value={form.quantity}
          onChange={handleChange}
          required
        />
      </label>

      <div className="actions">
        <button type="submit" className="primary">
          {editing ? "Save changes" : "Add product"}
        </button>
        {editing && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
