// src/pages/Login.js
import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const nav = useNavigate();

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);

      // Save token
      localStorage.setItem("token", res.data.token);

      // Redirect based on role
      if (res.data.user?.role === "admin") nav("/admin");
      else nav("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 520 }} className="mx-auto mt-5">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <input
          name="email"
          type="email"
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
        <button className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
}
