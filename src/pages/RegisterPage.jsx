import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Mail, Lock, User, Phone, Calendar, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RegisterPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    birth: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const { showNotification, registerWithDB } = useApp();
  const navigate = useNavigate();

  const validateStep = () => {
    let newErrors = {};
    if (step === 1) {
      if (!formData.name || formData.name.length < 2) newErrors.name = 'Аты-жөніңізді жазыңыз';
    } else if (step === 2) {
      if (!/^\d{11}$/.test(formData.phone)) newErrors.phone = 'Телефон 11 цифрдан тұруы керек';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email форматы дұрыс емес';
    } else if (step === 3) {
      if (formData.password.length < 6 || !/\d/.test(formData.password)) newErrors.password = 'Пароль: кемінде 6 символ және 1 сан';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Парольдер сәйкес келмейді';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const handleRegister = (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    // SQLite-ке жазу
    const result = registerWithDB({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      password: formData.password,
      birth: formData.birth,
    });

    if (result && result.error === 'exists') {
      showNotification('Бұл email тіркелген!', 'error');
      setStep(2);
      return;
    }

    showNotification('Тіркелу сәтті аяқталды! 🎉', 'success');
    navigate('/login');
  };

  return (
    <div className="auth-section">
      <div className="auth-card">
        <h1 className="auth-title">Тіркелу</h1>
        <p className="auth-sub">ShopKZ-ге қош келдіңіз!</p>

        {/* PROGRESS BAR */}
        <div className="step-progress">
          {[1, 2, 3].map(s => (
            <React.Fragment key={s}>
              <div className={`step-circle ${step >= s ? 'active' : ''} ${step > s ? 'done' : ''}`}>
                {step > s ? '✓' : s}
              </div>
              {s < 3 && <div className={`step-line ${step > s ? 'done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>

        <form onSubmit={step === 3 ? handleRegister : (e) => e.preventDefault()}>
          <AnimatePresence mode='wait'>
            {step === 1 && (
              <motion.div key="step1" className="form-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="form-group">
                  <label>Аты-жөні *</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>👤</span>
                    <input 
                      type="text" 
                      placeholder="Ерлан Абдуллин" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      style={{ paddingLeft: '40px' }}
                    />
                  </div>
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>Туған жылы</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>📅</span>
                    <input 
                      type="date" 
                      value={formData.birth}
                      onChange={(e) => setFormData({...formData, birth: e.target.value})}
                      style={{ paddingLeft: '40px' }}
                    />
                  </div>
                </div>
                <button type="button" onClick={nextStep} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Келесі ➔
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" className="form-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="form-group">
                  <label>Телефон *</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>📞</span>
                    <input 
                      type="tel" 
                      placeholder="87001234567" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      style={{ paddingLeft: '40px' }}
                    />
                  </div>
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>📧</span>
                    <input 
                      type="email" 
                      placeholder="email@example.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      style={{ paddingLeft: '40px' }}
                    />
                  </div>
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" onClick={prevStep} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                    Артқа
                  </button>
                  <button type="button" onClick={nextStep} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                    Келесі
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" className="form-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="form-group">
                  <label>Пароль *</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>🔒</span>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      style={{ paddingLeft: '40px' }}
                    />
                  </div>
                  {errors.password && <span className="error-text">{errors.password}</span>}
                </div>
                <div className="form-group">
                  <label>Пароль қайталау *</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>🔒</span>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      style={{ paddingLeft: '40px' }}
                    />
                  </div>
                  {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" onClick={prevStep} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                    Артқа
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                    Тіркелу
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <p className="auth-switch">
          Аккаунтыңыз бар ма? <Link to="/login">Кіру</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
