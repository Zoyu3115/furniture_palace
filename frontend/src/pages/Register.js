// src/pages/Register.js
import React, { useState } from "react";
import api from "../api/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", mobile: "", email: "", password: "" });

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const { name, mobile, email, password } = form;

    // Mobile: exactly 10 digits
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(mobile)) {
      alert("Mobile number must be exactly 10 digits.");
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }

    // Password: at least 6 characters
    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return false;
    }

    return true;
  };

  const onSubmit = async e => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await api.post("/auth/register", form);
      alert(res.data.message || "Registered successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred during registration.");
    }
  };

  return (
    <div style={{ maxWidth: 520 }} className="mx-auto">
      <h3>Register</h3>
      <form onSubmit={onSubmit}>
        <input
          name="name"
          onChange={onChange}
          className="form-control mb-2"
          placeholder="Name"
          required
        />
        <input
          name="mobile"
          onChange={onChange}
          className="form-control mb-2"
          placeholder="Mobile"
          required
        />
        <input
          name="email"
          onChange={onChange}
          className="form-control mb-2"
          placeholder="Email"
          required
        />
        <input
          name="password"
          type="password"
          onChange={onChange}
          className="form-control mb-2"
          placeholder="Password"
          required
        />
        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}
