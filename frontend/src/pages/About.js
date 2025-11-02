import React from "react";

function About() {
  return (
    <section className="about">
      <h2>About Us</h2>
      <p>
        At <strong>Furniture Palace</strong>, we believe your home deserves the best.  
        We offer premium furniture with modern designs, top-notch materials, and affordable prices.
      </p>

      <div className="about-stats">
        <div className="stat-box">
          <h3>10+</h3>
          <p>Years of Experience</p>
        </div>
        <div className="stat-box">
          <h3>5000+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat-box">
          <h3>100+</h3>
          <p>Exclusive Designs</p>
        </div>
      </div>
    </section>
  );
}

export default About;
