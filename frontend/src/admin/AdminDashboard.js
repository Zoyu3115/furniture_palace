import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <h1 className="mb-4">Admin Dashboard</h1>

      <div className="row">
        {/* Manage Products */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h5 className="card-title">Products</h5>
              <p className="card-text">Add, edit, or remove products</p>
              <Link to="/admin/add-product" className="btn btn-primary">
                Manage Products
              </Link>
            </div>
          </div>
        </div>

        {/* Manage Users */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h5 className="card-title">Users</h5>
              <p className="card-text">View registered users</p>
              <Link to="/admin/users" className="btn btn-success">
                View Users
              </Link>
            </div>
          </div>
        </div>

        {/* Manage Orders */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h5 className="card-title">Orders</h5>
              <p className="card-text">Check customer orders</p>
              <Link to="/admin/orders" className="btn btn-warning">
                Manage Orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
