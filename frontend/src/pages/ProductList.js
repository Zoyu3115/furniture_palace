import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { getToken } from "../api/auth";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Fetch products error:", err));
  }, []);

  const handleBuy = async (product) => {
    try {
      const token = getToken();
      if (!token) {
        alert("Please login first!");
        return;
      }

      await api.post(
        "/orders",
        {
          items: [{ product: product._id, quantity: 1 }],
          total: product.price,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("✅ Order placed successfully!");
    } catch (err) {
      console.error("Order error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to place order.");
    }
  };

  return (
    <div className="container mt-4">
      <h3>All Products</h3>
      <div className="row">
        {products.map((p) => (
          <div className="col-md-3 mb-4" key={p._id}>
            <div className="card h-100 shadow-sm">
              <img
                src={`http://localhost:5000/uploads/${p.image}`}
                alt={p.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text text-muted small">{p.description}</p>
                <p className="card-text fw-bold">₹{p.price}</p>
                <button
                  onClick={() => handleBuy(p)}
                  className="btn btn-success mt-auto"
                >
                  🛒 Buy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
