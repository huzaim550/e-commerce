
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
    <main className="mx-auto w-full max-w-6xl px-6 py-10 pb-16">

      <h1 className="mb-7 text-3xl font-semibold text-neutral-950 sm:text-4xl">
        Admin Dashboard
      </h1>

      <h2 className="my-6 text-xl font-semibold text-neutral-800">
        {editingId ? "Edit Product" : "Add New Product"}
      </h2>

      <form onSubmit={handleSubmit} className="mb-6 flex w-full max-w-xl flex-col gap-3">

        <input
          className="min-h-11 w-full border border-neutral-300 bg-white px-3 py-2.5 text-neutral-950 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-900"
          type="text"
          name="title"
          placeholder="Product Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          className="min-h-11 w-full border border-neutral-300 bg-white px-3 py-2.5 text-neutral-950 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-900"
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          required
        />

        <textarea
          className="min-h-[110px] w-full resize-y border border-neutral-300 bg-white px-3 py-2.5 text-neutral-950 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-900"
          name="description"
          placeholder="Product Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          className="min-h-11 w-full border border-neutral-300 bg-white px-3 py-2.5 text-neutral-950 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-900"
          type="number"
          name="price"
          placeholder="Product Price"
          value={form.price}
          onChange={handleChange}
          min="0"
          step="0.01"
          required
        />

        <button
          className="min-h-10 border border-neutral-950 bg-neutral-950 px-4 py-2 text-white transition-colors hover:bg-white hover:text-neutral-950"
          type="submit"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>

        {editingId && (
          <button
            className="min-h-10 border border-neutral-950 bg-white px-4 py-2 text-neutral-950 transition-colors hover:bg-neutral-100"
            type="button"
            onClick={resetForm}
          >
            Cancel Editing
          </button>
        )}

      </form>

      {message && <p className="my-3 text-sm text-green-800">{message}</p>}
      {error && <p className="my-3 text-sm text-red-800">{error}</p>}

      <hr className="my-8 border-0 border-t border-neutral-300" />

      <h2 className="my-6 text-xl font-semibold text-neutral-800">
        All Products ({products.length})
      </h2>

      {loading ? (
        <p className="text-neutral-600">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-neutral-600">No products found.</p>
      ) : (

        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-[18px]">

          {products.map(product => (

            <article className="min-w-0 border border-neutral-300 bg-white p-3.5" key={product._id}>

              <img
                className="mb-3.5 block h-[180px] w-full bg-neutral-100 object-contain"
                src={product.image}
                alt={product.title}
              />

              <h3 className="mb-2 break-words font-semibold text-neutral-950">{product.title}</h3>

              <p className="mb-3 break-words text-sm leading-relaxed text-neutral-600">{product.description}</p>

              <strong className="font-bold text-neutral-950">${product.price}</strong>

              <div className="mt-3.5 flex flex-wrap gap-2">

                <button
                  className="min-h-10 border border-neutral-950 bg-neutral-950 px-4 py-2 text-white transition-colors hover:bg-white hover:text-neutral-950"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>

                <button
                  className="min-h-10 border border-neutral-950 bg-white px-4 py-2 text-neutral-950 transition-colors hover:bg-neutral-100"
                  onClick={() => handleDelete(product._id)}
                >
                  Delete
                </button>

              </div>
            </article>

          ))}

        </div>
      )}

    </main>
  );
}

export default Admin;
