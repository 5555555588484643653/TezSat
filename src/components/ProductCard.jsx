import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useApp();
  const isLiked = wishlist.includes(product.id);

  return (
    <div className="product-card">
      <Link to={`/shop/${product.id}`} className="product-img-wrapper" style={{ display: 'block', position: 'relative' }}>
        <img className="product-img" src={product.image || 'https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&w=800&q=80'} alt={product.name} />
        <button 
          className={`like-btn ${isLiked ? 'liked' : ''}`} 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            zIndex: 10,
            background: 'rgba(255,255,255,0.92)',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            cursor: 'pointer',
            fontSize: '18px'
          }}
        >
          {isLiked ? '❤️' : '🤍'}
        </button>
      </Link>
      <div className="product-info">
        <span className="product-cat">{product.category}</span>
        <Link to={`/shop/${product.id}`} className="product-name" style={{ display: 'block' }}>{product.name}</Link>
        <div className="product-footer">
          <span className="product-price">
            <span className="price-value">{product.price.toLocaleString()}</span>
            <span className="price-currency">₸</span>
          </span>
          <button className="btn-cart" onClick={() => addToCart(product)}>Себетке</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
