import React, { useState } from 'react';
//import './DescriptionBox.css';

const DescriptionBox = () => {
  const [tab, setTab] = useState('description');
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className={`descriptionbox-nav-box ${tab === 'description' ? 'active' : 'fade'}`} onClick={() => setTab('description')}>Description</div>
        <div className={`descriptionbox-nav-box ${tab === 'reviews' ? 'active' : 'fade'}`} onClick={() => setTab('reviews')}>Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        {tab === 'description' ? (
          <>
            <p>A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment. This premium quality product is crafted from 100% organic cotton.</p>
            <p>The fabric is soft, breathable, and perfect for all-day wear. Available in multiple sizes to ensure a perfect fit for everyone.</p>
          </>
        ) : (
          <div className="reviews">
            <p>⭐⭐⭐⭐⭐ — "Amazing quality!" — Priya S.</p>
            <p>⭐⭐⭐⭐ — "Good product, fast delivery." — Rahul M.</p>
            <p>⭐⭐⭐⭐⭐ — "Best purchase this season!" — Ananya K.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DescriptionBox;
