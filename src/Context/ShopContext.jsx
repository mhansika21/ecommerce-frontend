import React, { createContext, useState, useEffect } from "react";
import all_product from "../Components/Assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  const savedCart = localStorage.getItem("cartItems");
  return savedCart ? JSON.parse(savedCart) : {};
};

const ShopContextProvider = (props) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());
  const [cartSize, setCartSize] = useState(0);

  // 💾 SAVE CART TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // 📦 CART SIZE CALCULATION
  useEffect(() => {
    const size = Object.values(cartItems).reduce(
      (total, item) => total + item.quantity,
      0
    );
    setCartSize(size);
  }, [cartItems]);

  // ➕ ADD TO CART
  const addToCart = (itemId, size) => {
    const key = `${itemId}_${size}`;

    setCartItems((prev) => ({
      ...prev,
      [key]: {
        id: itemId,
        size,
        quantity: prev[key] ? prev[key].quantity + 1 : 1,
      },
    }));
  };

  // ➖ REMOVE FROM CART
  const removeFromCart = (itemId, size) => {
    const key = `${itemId}_${size}`;

    setCartItems((prev) => {
      if (!prev[key]) return prev;

      const newQty = prev[key].quantity - 1;

      if (newQty <= 0) {
        const updated = { ...prev };
        delete updated[key];
        return updated;
      }

      return {
        ...prev,
        [key]: { ...prev[key], quantity: newQty },
      };
    });
  };

  // 💰 TOTAL CALCULATION
  const getTotalCartAmount = () => {
    let total = 0;

    for (const key in cartItems) {
      const item = cartItems[key];
      const product = all_product.find((p) => p.id === item.id);

      if (product) {
        total += product.new_price * item.quantity;
      }
    }

    return total;
  };

  const contextValue = {
    all_product,
    cartItems,
    cartSize,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;