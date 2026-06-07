import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import cart_cross_icon from '../Assets/cart_cross_icon.png';
import './CartItems.css';

const CartItems = () => {
  const navigate = useNavigate();

  const { all_product, cartItems, removeFromCart, getTotalCartAmount } =
    useContext(ShopContext);

  const cartEntries = Object.values(cartItems);

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Size</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      <hr />

      {cartEntries.length === 0 && (
        <p style={{ padding: '30px', color: '#777' }}>
          Your cart is empty.
        </p>
      )}

      {cartEntries.map((entry, idx) => {
        const product = all_product.find(p => p.id === entry.id);
        if (!product) return null;

        return (
          <div key={idx}>
            <div className="cartitems-format">
              <img src={product.image} alt={product.name} className="carticon-product-icon" />
              <p>{product.name}</p>
              <p>₹{product.new_price}</p>
              <p>{entry.size}</p>
              <button className="cartitems-quantity">{entry.quantity}</button>
              <p>₹{(product.new_price * entry.quantity).toFixed(2)}</p>
              <img
                className="cartitems-remove-icon"
                src={cart_cross_icon}
                alt="remove"
                onClick={() => removeFromCart(entry.id, entry.size)}
              />
            </div>
            <hr />
          </div>
        );
      })}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>

          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>

            <hr />

            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>

            <hr />

            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>₹{getTotalCartAmount()}</h3>
            </div>
          </div>

          {/* ✅ FIXED BUTTON */}
          <button onClick={() => navigate("/checkout")}>
            PROCEED TO CHECKOUT
          </button>
        </div>

        <div className="cartitems-promocode">
          <p>If you have a promo code, enter it here</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder="Promo code" />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;