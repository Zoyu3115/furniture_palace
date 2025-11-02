import React from "react";
import banner from "../assets/banner.jpg";

const products = [
  {
    id: 1,
    name: "Luxury Sofa Set",
    price: "₹24,999",
    img: "https://via.placeholder.com/250x150?text=Sofa+Set",
  },
  {
    id: 2,
    name: "Wooden Dining Table",
    price: "₹18,499",
    img: "https://via.placeholder.com/250x150?text=Dining+Table",
  },
  {
    id: 3,
    name: "Modern Bed Frame",
    price: "₹29,999",
    img: "https://via.placeholder.com/250x150?text=Bed+Frame",
  },
  {
    id: 4,
    name: "Office Chair",
    price: "₹8,999",
    img: "https://via.placeholder.com/250x150?text=Office+Chair",
  },
];

function Home() {
  return (
    <section className="home">
      <div className="banner-section">
        <img src={banner} alt="Furniture Banner" className="banner" />
        <div className="banner-text">
          <h2>Welcome to Furniture Palace</h2>
          <p>Stylish and affordable furniture for every home.</p>
        </div>
      </div>

      <h3 className="product-heading">Our Featured Products</h3>
      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
            <p className="price">{item.price}</p>
            <button className="buy-btn">View Details</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Home;
