import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { ChevronLeft, ShoppingCart, Heart } from 'lucide-react';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { allProducts, addToCart, toggleWishlist, wishlist } = useApp();
  const navigate = useNavigate();

  const product = allProducts.find(p => p.id === parseInt(id));
  const isLiked = wishlist.includes(product?.id);

  if (!product) {
    return (
      <div className="container section text-center">
        <h2>Тауар табылмады 😕</h2>
        <Link to="/shop" className="btn btn-primary mt-4">Каталогқа қайту</Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <button onClick={() => navigate(-1)} className="btn-back" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--mid)', marginBottom: '32px', fontWeight: 600 }}>
        <ChevronLeft size={20} /> Артқа қайту
      </button>

      <div className="product-detail-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'start' }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="product-detail-img"
          style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}
        >
          <img src={product.image} alt={product.name} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="product-detail-info"
        >
          <span className="product-cat" style={{ display: 'inline-block', padding: '6px 16px', background: 'var(--light)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '16px' }}>
            {product.category}
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2 }}>{product.name}</h1>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '24px' }}>
            {product.price.toLocaleString()} ₸
          </div>
          
          <p style={{ fontSize: '1.1rem', color: 'var(--mid)', marginBottom: '40px', lineHeight: 1.7 }}>
            {product.desc || 'Бұл тауар туралы толық ақпарат жақында қосылады. Жоғары сапалы және сенімді таңдау.'}
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => addToCart(product)}
              className="btn btn-primary" 
              style={{ flex: 1, minWidth: '200px', justifyContent: 'center', padding: '16px' }}
            >
              <ShoppingCart size={20} /> Себетке қосу
            </button>
            <button 
              onClick={() => toggleWishlist(product.id)}
              className="btn" 
              style={{ 
                width: '56px', 
                height: '56px', 
                padding: 0, 
                justifyContent: 'center', 
                background: isLiked ? '#fee2e2' : 'var(--light)',
                color: isLiked ? '#ef4444' : 'var(--mid)',
                border: 'none',
                borderRadius: '16px'
              }}
            >
              <Heart size={24} fill={isLiked ? '#ef4444' : 'none'} />
            </button>
          </div>

          <div style={{ marginTop: '48px', padding: '24px', background: 'var(--light)', borderRadius: '20px' }}>
            <h4 style={{ marginBottom: '12px' }}>Жеткізу шарттары:</h4>
            <ul style={{ listStyle: 'none', padding: 0, color: 'var(--mid)', fontSize: '0.9rem' }}>
              <li style={{ marginBottom: '8px' }}>🚀 Жылдам жеткізу (1-3 күн)</li>
              <li style={{ marginBottom: '8px' }}>🛡️ 30 күн ішінде қайтару кепілдігі</li>
              <li>💳 Қауіпсіз онлайн төлем</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
