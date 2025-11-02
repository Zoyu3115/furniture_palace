// src/pages/ProductDetails.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

// Fallback static products (used if API fails)
import sofa from "../assets/sofa.jpg";
import chair from "../assets/chair.jpg";
import table from "../assets/table.jpg";

const fallbackProducts = {
  1: { name: "Luxury Sofa", price: 599, image: sofa, description: "Soft and elegant." },
  2: { name: "Modern Chair", price: 199, image: chair, description: "Comfortable and stylish." },
  3: { name: "Wooden Table", price: 299, image: table, description: "Durable and modern design." },
};

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch(() => {
        // fallback to static product if API fails
        setProduct(fallbackProducts[id]);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-5">Loading...</div>;

  if (!product) return <div className="text-center py-5">Product not found.</div>;

  return (
    <div style={{ maxWidth: 900 }} className="mx-auto my-5">
      <img
        src={product.image ? (product.image.startsWith("http") ? product.image : `http://localhost:5000${product.image}`) : "/placeholder.jpg"}
        className="img-fluid mb-3 rounded"
        alt={product.name}
      />
      <h2 className="mb-2">{product.name}</h2>
      <p className="text-muted mb-3">${product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}
