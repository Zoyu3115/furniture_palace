// src/components/UsersList.jsx
import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { getToken } from "../api/auth";

export default function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = getToken();
        if (!token) return alert("No token found. Please log in first.");

        const res = await api.get("/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Failed to fetch users");
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="container mt-3">
      <h3>Users List</h3>
      <ul className="list-group">
        {users.map((u) => (
          <li key={u._id} className="list-group-item">
            {u.name} — {u.email} ({u.role})
          </li>
        ))}
      </ul>
    </div>
  );
}
