import React from "react";
import logo from "../Assets/logo.png";
import instagram_icon from "../Assets/instagram_icon.png";
import pintester_icon from "../Assets/pintester_icon.png";
import whatsapp_icon from "../Assets/whatsapp_icon.png";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* LOGO */}
      <div className="footer-logo">
        <img src={logo} alt="Logo" />
        <p>SHOPPER</p>
      </div>

      {/* LINKS */}
      <ul className="footer-links">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      {/* SOCIAL ICONS */}
      <div className="footer-social-icon">

        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <img src={instagram_icon} alt="Instagram" />
        </a>

        <a href="https://pinterest.com" target="_blank" rel="noreferrer">
          <img src={pintester_icon} alt="Pinterest" />
        </a>

        <a href="https://whatsapp.com" target="_blank" rel="noreferrer">
          <img src={whatsapp_icon} alt="WhatsApp" />
        </a>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-copyright">
        <hr />
        <p>Copyright © 2026 - SHOPPER All Rights Reserved</p>
      </div>

    </footer>
  );
};

export default Footer;