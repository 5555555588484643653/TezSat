import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ContactPage = () => {
  const { showNotification } = useApp();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    showNotification('Хабарламаңыз жіберілді! Жақында жауап береміз 📧');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page container section">
      <h1 className="section-title">Бізбен байланыс</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '50px', marginTop: '40px' }}>
        <div className="contact-info">
          <h2 style={{ marginBottom: '20px' }}>Байланыс деректері</h2>
          <p style={{ color: 'var(--mid)', marginBottom: '30px' }}>
            Сұрақтарыңыз немесе ұсыныстарыңыз болса, бізге хабарласыңыз. 
            Біздің топ сізге көмектесуге әрқашан дайын.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ background: 'var(--light)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
                <Phone size={24} />
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>Телефон</div>
                <div style={{ color: 'var(--mid)' }}>+7 700 000 0000</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ background: 'var(--light)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
                <Mail size={24} />
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>Email</div>
                <div style={{ color: 'var(--mid)' }}>info@shopkz.kz</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ background: 'var(--light)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
                <MapPin size={24} />
              </div>
              <div>
                <div style={{ fontWeight: 700 }}>Мекен-жай</div>
                <div style={{ color: 'var(--mid)' }}>Астана қаласы, Қазақстан</div>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form" style={{
          background: 'var(--white)',
          padding: '40px',
          borderRadius: '24px',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow)'
        }}>
          <h2 style={{ marginBottom: '20px' }}>Хабарлама қалдыру</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Аты-жөніңіз</label>
              <input 
                type="text" 
                required 
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                placeholder="Ерлан"
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                required 
                value={form.email}
                onChange={(e) => setForm({...form, email: e.target.value})}
                placeholder="email@example.com"
              />
            </div>
            <div className="form-group">
              <label>Хабарлама</label>
              <textarea 
                required 
                rows="5"
                value={form.message}
                onChange={(e) => setForm({...form, message: e.target.value})}
                placeholder="Сұрағыңызды осында жазыңыз..."
                style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '2px solid var(--border)', resize: 'vertical' }}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Жіберу <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
