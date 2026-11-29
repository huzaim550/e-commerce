
import { useState, useEffect } from "react";

function Admin() {
  const API_URL = "http://localhost:3000/api/products";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    image: "",
    title: "",
    description: "",
    price: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // GET: Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not fetch products");
      }

      const data = await response.json();
      setProducts(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  // POST / PUT: Add or update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setMessage("");

      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...form,
            price: Number(form.price)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setMessage(
        isEditing
          ? "Product updated successfully!"
          : "Product added successfully!"
      );

      resetForm();
      fetchProducts();

    } catch (err) {
      setError(err.message);
    }
  };

  // Fill form with existing product data
  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      image: product.image || "",
      title: product.title || "",
      description: product.description || "",
      price: product.price ?? ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE: Remove product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setMessage("Product deleted successfully!");
      setProducts(prev => prev.filter(p => p._id !== id));

      if (editingId === id) {
        resetForm();
      }

    } catch (err) {
      setError(err.message);
    }
  };

  // Reset form
  const resetForm = () => {
    setEditingId(null);

    setForm({
      image: "",
      title: "",
      description: "",
      price: ""
    });
  };

  return (
    <div className="admin-container">

      <h1>Admin Dashboard</h1>

      <h2>
        {editingId ? "Edit Product" : "Add New Product"}
      </h2>

      <form onSubmit={handleSubmit} className="admin-form">

        <input
          type="text"
          name="title"
          placeholder="Product Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Product Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Product Price"
          value={form.price}
          onChange={handleChange}
          min="0"
          step="0.01"
          required
        />

        <button type="submit">
          {editingId ? "Update Product" : "Add Product"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Editing
          </button>
        )}

      </form>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <hr />

      <h2>All Products ({products.length})</h2>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (

        <div className="admin-products">

          {products.map(product => (

            <div className="admin-product" key={product._id}>

              <img
                src={product.image}
                alt={product.title}
              />

              <h3>{product.title}</h3>

              <p>{product.description}</p>

              <strong>${product.price}</strong>

              <div className="admin-actions">

                <button onClick={() => handleEdit(product)}>
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(product._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default Admin;
