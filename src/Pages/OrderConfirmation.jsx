import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import "./CSS/OrderConfirmation.css"


const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { orderId, address } = location.state || {};

  useEffect(() => {
    // 🎊 Confetti blast on page load
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
  }, []);

  return (
    <div className="order-container">
      <div className="success-icon">✔</div>

      <h2>Order Confirmed</h2>

      {orderId ? (
        <>
          <p className="order-id">
            Order ID: <span>{orderId}</span>
          </p>

          {address && (
            <div className="address-box">
              <h3>Delivery Details</h3>
              <p>{address.name}</p>
              <p>{address.phone}</p>
              <p>{address.address}</p>
              <p>{address.pincode}</p>
            </div>
          )}

          <div className="status-badge">Processing</div>

          <div className="btn-group">
            <button onClick={() => navigate("/shop")}>
              Continue Shopping
            </button>

            <button
              className="secondary"
              onClick={() => navigate("/cart")}
            >
              Go to Cart
            </button>
          </div>
        </>
      ) : (
        <p className="error">No order found.</p>
      )}
    </div>
  );
};

export default OrderConfirmation;
