import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { getToken } from "../api/auth"; // adjust if your token helper is named differently

export default function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = getToken(); // get your JWT token
        const res = await api.get("/admin/users", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(res.data);
      } catch (err) {
        alert("Failed to fetch users");
      }
    };
    fetchUsers();
  }, []);

  return (
    <div>
      <h3>Users</h3>
      <ul className="list-group">
        {users.map(u => (
          <li key={u._id} className="list-group-item">
            {u.name} — {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}