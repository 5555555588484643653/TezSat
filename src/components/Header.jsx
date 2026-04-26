import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Sun, Moon, User, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header = () => {
  const { cart, isDarkMode, setIsDarkMode, currentUser, logout } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  const navLinks = [
    { name: 'Басты бет', path: '/' },
    { name: 'Тауарлар', path: '/shop' },
    { name: 'Байланыс', path: '/contact' },
  ];

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">🛍 ShopKZ</Link>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          {navLinks.map(link => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          {currentUser?.role === 'admin' && (
            <Link to="/admin" className="nav-link admin-link" onClick={() => setIsMenuOpen(false)}>Админ</Link>
          )}

          <div className="nav-auth">
            {currentUser ? (
              <div className="user-info">
                <span className="user-name">👤 {currentUser.name}</span>
                <button onClick={logout} className="logout-btn">Шығу</button>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="nav-link auth-link">Кіру</Link>
                <Link to="/register" className="nav-link auth-link">Тіркелу</Link>
              </div>
            )}
          </div>
        </nav>

        <div className="header-actions">

          <button 
            className="theme-toggle" 
            onClick={() => setIsDarkMode(!isDarkMode)}
            title={isDarkMode ? 'Күндізгі режим' : 'Түнгі режим'}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          <Link to="/cart" className="cart-btn">
            🛒 <span>Себет</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          <button className="burger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? '✖️' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
