import React from "react";
import { useNavigate } from "react-router-dom";
import CartItems from "../Components/CartItems/CartItems";

const Cart = () => {
  const navigate = useNavigate();

  return (
    <div>

      <CartItems />

      <div style={{ textAlign: "center", marginTop: "30px" }}>

        <button onClick={() => navigate("/shop")}>
          Continue Shopping
        </button>

        <button
          onClick={() => navigate("/checkout")}
          style={{
            marginLeft: "10px",
            background: "#ff4141",
            color: "white",
            padding: "10px 20px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Proceed to Checkout
        </button>

      </div>

    </div>
  );
};

export default Cart;