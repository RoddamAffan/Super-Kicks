// AllOrders.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AllOrders.css';

function AllOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/orders')
      .then(res => setOrders(res.data))
      .catch(err => console.error('Error fetching orders:', err));
  }, []);

  return (
    <div className="allorders-container">
      <h2>All Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order, index) => (
          <div key={index} className="order-card">
            <h3>User: {order.user?.name}</h3>
            <p>Email: {order.user?.email}</p>
            <p>Order Date: {new Date(order.date).toLocaleString()}</p>
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.cart.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price}</td>
                    <td>₹{item.quantity * item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h4>Total Amount: ₹{order.total}</h4>
          </div>
        ))
      )}
    </div>
  );
}

export default AllOrders;
