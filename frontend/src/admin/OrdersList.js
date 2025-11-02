import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function OrdersList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api
      .get("/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Fetch orders error:", err));
  }, []);

  return (
    <div className="container mt-4">
      <h3>📦 Orders</h3>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((o) => (
          <div key={o._id} className="card mb-3 p-3 shadow-sm">
            <div><strong>User:</strong> {o.user?.name} ({o.user?.email})</div>
            <div><strong>Total:</strong> ₹{o.total}</div>
            <div>
              <strong>Items:</strong>{" "}
              {o.items.map((i) => i.product?.name).join(", ")}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
