import React, { useContext, useState } from 'react';
import { ShopContext } from '../../Context/ShopContext';
import { useWishlist } from '../../Context/WishlistContext';
import star_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png';
import './ProductDisplay.css';

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);
  const { addToWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState('M');

  if (!product) return <div style={{ padding: '60px', textAlign: 'center' }}>Product not found</div>;

  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          {[product.image, product.image, product.image, product.image].map((img, i) => (
            <img key={i} src={img} alt="" />
          ))}
        </div>
        <div className="productdisplay-img">
          <img className="productdisplay-main-img" src={product.image} alt={product.name} />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-stars">
          {[1,2,3,4].map(i => <img key={i} src={star_icon} alt="star" />)}
          <img src={star_dull_icon} alt="star" />
          <p>(122)</p>
        </div>
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">₹{product.old_price}</div>
          <div className="productdisplay-right-price-new">₹{product.new_price}</div>
        </div>
        <div className="productdisplay-right-description">
          A light, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.
        </div>
        <div className="productdisplay-right-size">
          <h1>Select Size</h1>
          <div className="productdisplay-right-sizes">
            {['S','M','L','XL','XXL'].map(size => (
              <div
                key={size}
                className={selectedSize === size ? 'size-selected' : ''}
                onClick={() => setSelectedSize(size)}
              >{size}</div>
            ))}
          </div>
        </div>
        <div className="productdisplay-right-buttons">
          <button onClick={() => addToCart(product.id, selectedSize)}>ADD TO CART</button>
          <button className="wishlist-btn" onClick={() => addToWishlist(product)}>❤️ WISHLIST</button>
        </div>
        <p className="productdisplay-right-category"><span>Category :</span> {product.category}, T-Shirt</p>
        <p className="productdisplay-right-category"><span>Tags :</span> Modern, Latest</p>
      </div>
    </div>
  );
};

export default ProductDisplay;