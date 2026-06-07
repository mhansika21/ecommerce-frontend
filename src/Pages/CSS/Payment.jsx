import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
//import "./Payment.css"
const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const address = location.state;

  const placeOrder = () => {
    const orderId = "ORD" + Math.floor(Math.random() * 1000000);

    navigate("/order-confirmation", {
      state: { orderId, address }
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Payment Method</h2>

      <div>
        <input type="radio" name="payment" defaultChecked /> Cash on Delivery
      </div>

      <div>
        <input type="radio" name="payment" /> UPI
      </div>

      <div>
        <input type="radio" name="payment" /> Card
      </div>

      <br />

      <button onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
};

export default Payment;