import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminHome.css';

function AdminHome() {
  const admin = JSON.parse(localStorage.getItem('admin'));
  const navigate = useNavigate();

  if (!admin) {
    return <h2 className="adminhome-error">Please login as admin to continue.</h2>;
  }

  const handleLogout = () => {
    localStorage.removeItem('admin');
    navigate('/alogin');
  };

  const handleUpdate = () => {
    navigate('/admin-update');
  };

  const handleViewOrders = () => {
    navigate('/all-orders');
  };

  return (
    <div className="adminhome-wrapper">
      {/* Top Buttons */}
      <div className="adminhome-buttons">
        <button onClick={handleUpdate} className="adminhome-btn update">Update Profile</button>
        <button onClick={handleLogout} className="adminhome-btn logout">Logout</button>
      </div>

      <h1 className="adminhome-title">Admin Dashboard</h1>

      {/* Admin Profile */}
      <div className="adminhome-profile">
        <img
          src={`http://localhost:5000/${admin.image}`}
          alt="Admin"
          className="adminhome-image"
        />
        <h2 className="adminhome-name">{admin.name}</h2>
      </div>

      {/* Dashboard Boxes */}
      <div className="adminhome-dashboard">

        <div className="dashboard-box" onClick={() => navigate('/add-user')}>
          <h3>Add New User</h3>
        </div>

        <div className="dashboard-box" onClick={() => navigate('/add-admin')}>
          <h3>Add New Admin</h3>
        </div>

        <div className="dashboard-box" onClick={() => navigate('/view-users')}>
          <h3>View All Users</h3>
        </div>

        <div className="dashboard-box" onClick={() => navigate('/view-admins')}>
          <h3>View All Admins</h3>
        </div>

        <div className="dashboard-box" onClick={() => navigate('/products')}>
          <h3>Manage Products</h3>
        </div>

        <div className="dashboard-box" onClick={handleViewOrders}>
          <h3>View All Orders</h3>
        </div>

        {/* ✅ New Box for Analytics */}
        <div className="dashboard-box" onClick={() => navigate('/analytics')}>
          <h3>📊 View Analytics</h3>
        </div>

      </div>
    </div>
  );
}

export default AdminHome;
