// src/PlaceOrder.jsx
import React from 'react';
import axios from 'axios';

function PlaceOrder() {
  const handlePlaceOrder = async () => {
    const orderData = {
      user: {
        name: "John Doe",
        email: "john@example.com",
        image: "uploads/john.jpg"  // You can use any dummy or actual image path
      },
      cart: [
        { name: "Product A", price: 100, quantity: 2 },
        { name: "Product B", price: 50, quantity: 1 }
      ],
      total: 250  // Total = 100×2 + 50×1
    };

    try {
      const response = await axios.post('http://localhost:5000/api/orders', orderData);
      alert("✅ Order placed successfully");
      console.log("Saved Order:", response.data);
    } catch (error) {
      console.error("❌ Failed to place order:", error);
      alert("❌ Order failed");
    }
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Place Order Test</h2>
      <button onClick={handlePlaceOrder} style={{
        padding: "10px 20px",
        backgroundColor: "#28a745",
        color: "#fff",
        fontWeight: "bold",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer"
      }}>
        Place Dummy Order
      </button>
    </div>
  );
}

export default PlaceOrder;
