import React from 'react';
import { Link } from 'react-router-dom';
import hero_image from '../Assets/hero_image.png';
import arrow from '../Assets/arrow.png';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <span>🤙</span>
          </div>
          <p>arrivals only</p>
          <p>new <br /> collections <br /> for everyone</p>
        </div>
        <Link to="/womens">
          <div className="hero-latest-btn">
            <div>Latest Collection</div>
            <img src={arrow} alt="arrow" />
          </div>
        </Link>
      </div>
      <div className="hero-right">
        <img src={hero_image} alt="Hero" />
      </div>
    </div>
  );
};

export default Hero;
