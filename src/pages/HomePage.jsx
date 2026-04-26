import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const HomePage = () => {
  const { allProducts } = useApp();

  const featuredProducts = allProducts.slice(0, 8);

  const categories = [
    { name: 'Электроника', icon: '📱' },
    { name: 'Киім', icon: '👕' },
    { name: 'Үй заттары', icon: '🏠' },
    { name: 'Спорт', icon: '⚽' },
    { name: 'Кітаптар', icon: '📚' },
    { name: 'Косметика', icon: '💄' },
  ];

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="hero-tag">🇰🇿 Қазақстандық онлайн дүкен</p>
            <h1 className="hero-title">Ең жақсы<br /><span className="accent">тауарлар</span><br />сізге арнап</h1>
            <p className="hero-sub">Мыңдаған тауарлар. Жылдам жеткізу. Сенімді сервис.</p>
            <div className="hero-btns">
              <Link to="/shop" className="btn btn-primary">Тауарларды көру</Link>
              <Link to="/register" className="btn btn-outline">Тіркелу</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Категориялар</h2>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.name} to={`/shop?category=${cat.name}`} className="category-card">
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{cat.icon}</div>
                <div>{cat.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section bg-light">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Танымал тауарлар</h2>
            <Link to="/shop" style={{ color: 'var(--primary)', fontWeight: 600 }}>Барлығын көру →</Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* PROMO STRIP */}
      <section className="promo-strip" style={{ background: 'var(--white)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', color: 'var(--dark)', padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '40px' }}>
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🚚</div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>Тегін жеткізу</div>
              <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>Барлық тауарларға</p>
            </div>
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🔄</div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>30 күн қайтару</div>
              <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>Кепілдікпен</p>
            </div>
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🛡️</div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>Қауіпсіз төлем</div>
              <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>100% сенімді</p>
            </div>
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>📞</div>
              <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>24/7 қолдау</div>
              <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>Кез келген уақытта</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
