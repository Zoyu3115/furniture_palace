import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { getToken } from "../api/auth";
import sofa from "../assets/sofa.jpg";
import chair from "../assets/chair.jpg";
import table from "../assets/table.jpg";
import { motion } from "framer-motion"; // optional for smooth animations

// Static fallback products
const staticProducts = [
  { id: 1, name: "Luxury Sofa", price: 599, image: sofa },
  { id: 2, name: "Modern Chair", price: 199, image: chair },
  { id: 3, name: "Wooden Table", price: 299, image: table },
];

function Shop() {
  const [products, setProducts] = useState(staticProducts);
  const [loading, setLoading] = useState(true);

  // Optionally fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        if (res.data && res.data.length > 0) setProducts(res.data);
      } catch (err) {
        console.warn("Using static products — failed to fetch from backend:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleBuy = async (product) => {
    try {
      const token = getToken();
      if (!token) return alert("⚠️ Please login first!");

      await api.post(
        "/orders",
        {
          productId: product._id || product.id,
          quantity: 1,
          total: product.price,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(`✅ Order placed successfully for ${product.name}!`);
    } catch (err) {
      console.error("Order error:", err.response?.data || err.message);
      alert("❌ Failed to place order. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3 text-muted">Loading products...</p>
      </div>
    );
  }

  return (
    <section className="shop container mt-5">
      <h2 className="mb-4 text-center">🛋️ Shop Our Best Sellers</h2>
      <div className="row justify-content-center">
        {products.map((p) => (
          <motion.div
            key={p._id || p.id}
            className="col-md-3 mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <div className="card h-100 shadow-sm border-0">
              <img
                src={p.image || sofa}
                alt={p.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column text-center">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text fw-bold text-success">₹{p.price}</p>

                <div className="mt-auto d-flex justify-content-center gap-2">
                  <Link
                    to={`/product/${p._id || p.id}`}
                    className="btn btn-outline-primary btn-sm"
                  >
                    View
                  </Link>
                  <button
                    onClick={() => handleBuy(p)}
                    className="btn btn-success btn-sm"
                  >
                    🛒 Buy
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Shop;
