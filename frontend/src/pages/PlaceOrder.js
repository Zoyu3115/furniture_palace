import React from "react";
import axios from "../api/axios"; // Use axios for HTTP requests

export default function PlaceOrder({ items }) {
  const place = async () => {
    try {
      const total = items.reduce((s, i) => s + i.qty * i.price, 0);
      await axios.post("/orders", { items, total }); // Use axios here
      alert("Order placed!");
    } catch (err) {
      alert("Order failed");
    }
  };

  return (
    <button className="btn btn-success" onClick={place}>
      Place order
    </button>
  );
}