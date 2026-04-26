import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { setCurrentUser, showNotification, loginWithDB, dbReady } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Admin тексеру
    if (email === 'admin@shop.kz' && password === 'admin123') {
      const admin = { name: 'Admin', email, role: 'admin' };
      setCurrentUser(admin);
      showNotification('Админ ретінде кірдіңіз! 👑');
      navigate('/');
      return;
    }

    // SQLite арқылы тексеру
    const user = loginWithDB(email, password);
    if (user) {
      setCurrentUser(user);
      showNotification(`Қош келдіңіз, ${user.name}! 👋`);
      navigate('/');
    } else {
      showNotification('Email немесе пароль қате!', 'error');
    }
  };

  return (
    <div className="auth-section">
      <div className="auth-card">
        <h1 className="auth-title">Кіру</h1>
        <p className="auth-sub">Аккаунтыңызға кіріңіз</p>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>📧</span>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com" 
                required 
                style={{ paddingLeft: '40px' }}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Пароль</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>🔒</span>
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                required 
                style={{ paddingLeft: '40px', paddingRight: '40px' }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ 
                  position: 'absolute', 
                  right: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer'
                }}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>
          
          <div className="admin-hint">
            <strong>Админ үшін:</strong> <br/>
            email: admin@shop.kz <br/>
            pass: admin123
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
            Кіру
          </button>
        </form>
        
        <p className="auth-switch">
          Аккаунтыңыз жоқ па? <Link to="/register">Тіркелу</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
