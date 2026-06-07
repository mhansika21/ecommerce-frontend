import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import { useWishlist } from '../../Context/WishlistContext';

import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import './Navbar.css';

const Navbar = () => {
  const [menu, setMenu] = useState("shop");

  const { cartSize } = useContext(ShopContext);
  const { wishlist } = useWishlist();

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Logo" />
        <p>SHOPPER</p>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu("shop")}>
          <Link to="/shop">Shop</Link>
          {menu === "shop" && <hr />}
        </li>

        <li onClick={() => setMenu("mens")}>
          <Link to="/mens">Men</Link>
          {menu === "mens" && <hr />}
        </li>

        <li onClick={() => setMenu("womens")}>
          <Link to="/womens">Women</Link>
          {menu === "womens" && <hr />}
        </li>

        <li onClick={() => setMenu("kids")}>
          <Link to="/kids">Kids</Link>
          {menu === "kids" && <hr />}
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/wishlist" className="nav-wishlist">
          ❤️ {wishlist.length}
        </Link>

        <Link to="/cart">
          <div className="nav-cart-icon">
            <img src={cart_icon} alt="cart" />
            <div className="nav-cart-count">{cartSize}</div>
          </div>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;