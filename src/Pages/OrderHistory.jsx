

import React, { useEffect, useState } from "react";
import "./OrderHistory.css";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(saved.reverse()); // latest first
  }, []);

  return (
    <div className="orders-container">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order, index) => (
          <div key={index} className="order-card">
            <h3>Order ID: {order.orderId}</h3>
            <p><b>Date:</b> {order.date}</p>
            <p><b>Status:</b> {order.status}</p>

            {order.address && (
              <div className="order-address">
                <p>{order.address.name}</p>
                <p>{order.address.phone}</p>
                <p>{order.address.address}</p>
                <p>{order.address.pincode}</p>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default OrderHistory;