import React from 'react';
import './ProductCard.css';

const ProductCard = ({ title, image, onAddToCart }) => {
  return (
    <div className="box">
      <div className="box-content">
        <h2>{title}</h2>
        <div className="box-img" style={{ backgroundImage: `url(${image})` }}></div>
        <button className="add-to-cart" onClick={onAddToCart}>Add to Cart</button>
        <p>See More</p>
      </div>
    </div>
  );
};

export default ProductCard;
