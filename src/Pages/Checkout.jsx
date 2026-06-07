import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    pincode: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all fields");
      return;
    }

    navigate("/payment", { state: form });
  };

  return (
    <div className="checkout">
      <h2>Delivery Address</h2>

      <input
        name="name"
        placeholder="Full Name"
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone Number"
        onChange={handleChange}
      />

      <input
        name="pincode"
        placeholder="Pincode"
        onChange={handleChange}
      />

      <textarea
        name="address"
        placeholder="Full Address"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        Deliver Here
      </button>
    </div>
  );
};

export default Checkout;