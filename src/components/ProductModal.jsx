import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Heart, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProductModal = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, wishlist } = useApp();
  if (!product) return null;
  
  const isLiked = wishlist.includes(product.id);

  return (
    <AnimatePresence>
      <motion.div 
        className="modal-overlay prod-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(4px)',
          padding: '20px'
        }}
      >
        <motion.div 
          className="modal-content"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            maxWidth: '600px',
            width: '100%',
            background: 'var(--white)',
            borderRadius: '20px',
            overflow: 'hidden',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}
        >
          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              background: 'rgba(255,255,255,0.8)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10
            }}
          >
            <X size={20} />
          </button>

          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
          />
          
          <div style={{ padding: '24px' }}>
            <span style={{ 
              background: 'var(--primary)', 
              color: '#fff', 
              padding: '4px 12px', 
              borderRadius: '20px', 
              fontSize: '0.8rem' 
            }}>
              {product.category}
            </span>
            <h2 style={{ marginTop: '12px', fontSize: '1.5rem', color: 'var(--dark)' }}>{product.name}</h2>
            <p style={{ 
              fontSize: '1.8rem', 
              fontWeight: 800, 
              color: 'var(--primary)', 
              margin: '8px 0' 
            }}>
              {product.price.toLocaleString()} ₸
            </p>
            <p style={{ color: 'var(--mid)', marginBottom: '20px' }}>
              {product.desc || 'Бұл тауар тамаша таңдау!'}
            </p>
            
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => { addToCart(product); onClose(); }}>
                <ShoppingCart size={18} />
                Себетке салу
              </button>
              <button 
                className={`like-btn ${isLiked ? 'liked' : ''}`} 
                onClick={() => toggleWishlist(product.id)}
                style={{
                  background: 'rgba(0,0,0,0.05)',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '10px 16px',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Heart size={20} fill={isLiked ? "#ef4444" : "none"} color={isLiked ? "#ef4444" : "#64748b"} />
              </button>
              <button className="btn btn-outline" onClick={onClose}>Жабу</button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductModal;
