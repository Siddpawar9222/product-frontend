import { useEffect, useState } from "react";
import { createProduct, deleteProduct, getProducts, updateProduct } from "./api";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";

export default function App() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null); // product being edited, or null
  const [error, setError] = useState("");

  const loadProducts = async () => {
    try {
      setProducts(await getProducts());
      setError("");
    } catch (e) {
      setError("Could not load products. Is the backend running on port 8080?");
    }
  };

  // Runs once when the page opens.
  useEffect(() => {
    loadProducts();
  }, []);

  // Create or update depending on whether we are editing.
  const handleSave = async (product) => {
    try {
      if (editing) {
        await updateProduct(editing.id, product);
      } else {
        await createProduct(product);
      }
      setEditing(null);
      await loadProducts();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main className="app">
      <h1>Product Manager</h1>
      {error && <p className="error">{error}</p>}

      <div className="layout">
        <ProductForm
          editing={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
        <ProductTable
          products={products}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      </div>
    </main>
  );
}
