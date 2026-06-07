import React from "react";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import LoginSignup from "./Pages/LoginSignup";
import Shop from "./Pages/Shop";
import Wishlist from "./Pages/Wishlist";
import OrderConfirmation from "./Pages/OrderConfirmation";
import Checkout from "./Pages/Checkout";
import Payment from "./Pages/Payment";
import OrderHistory from "./Pages/OrderHistory";

import { WishlistProvider } from "./Context/WishlistContext";
import ShopContextProvider from "./Context/ShopContext";

import Footer from "./Components/Footer/Footer"; // ✅ FIXED IMPORT

import banner_mens from "./Components/Assets/banner_mens.png";
import banner_women from "./Components/Assets/banner_women.png";
import banner_kids from "./Components/Assets/banner_kids.png";

function App() {
  return (
    <BrowserRouter>
      <ShopContextProvider>
        <WishlistProvider>

          {/* NAVBAR */}
          <Navbar />

          {/* ROUTES */}
          <Routes>
            <Route path="/" element={<LoginSignup />} />
            <Route path="/shop" element={<Shop />} />

            <Route
              path="/mens"
              element={<ShopCategory banner={banner_mens} category="men" />}
            />

            <Route
              path="/womens"
              element={<ShopCategory banner={banner_women} category="women" />}
            />

            <Route
              path="/kids"
              element={<ShopCategory banner={banner_kids} category="kid" />}
            />

            <Route path="/product/:productId" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />

            {/* CHECKOUT FLOW */}
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />

            {/* ORDER HISTORY */}
            <Route path="/orders" element={<OrderHistory />} />
          </Routes>

          {/* FOOTER (OUTSIDE ROUTES) */}
          <Footer />

        </WishlistProvider>
      </ShopContextProvider>
    </BrowserRouter>
  );
}

export default App;