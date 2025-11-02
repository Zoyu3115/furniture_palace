import React, { useState } from "react";
import api from "../api/axios";
import { getToken } from "../api/auth";

export default function AddProduct() {
  const [form, setForm] = useState({ name: "", price: "", description: "" });
  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("price", form.price);
    fd.append("description", form.description);
    if (file) fd.append("image", file);

    try {
      const token = getToken();
      if (!token) {
        alert("Please login as admin first.");
        return;
      }

      await api.post("/admin/add-product", fd, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✅ Product added successfully!");
      setForm({ name: "", price: "", description: "" });
      setFile(null);
    } catch (err) {
      console.error("Add Product Error:", err.response?.data || err.message);
      alert("❌ Error adding product. Check console for details.");
    }
  };

  return (
    <div style={{ maxWidth: 600 }} className="mx-auto mt-4">
      <h3>Add Product</h3>
      <form onSubmit={submit}>
        <input
          className="form-control mb-2"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <textarea
          className="form-control mb-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="file"
          className="form-control mb-2"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button type="submit" className="btn btn-primary w-100">
          Add Product
        </button>
      </form>
    </div>
  );
}
