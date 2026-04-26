import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, CreditCard, Truck, User, MapPin, Phone } from 'lucide-react';

const CartPage = () => {
  const { cart, setCart, removeFromCart, updateCartQty, showNotification, currentUser } = useApp();
  const navigate = useNavigate();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({
    fullName: currentUser?.name || '',
    address: '',
    phone: '',
    payment: 'cash'
  });

  const subtotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);
  const shipping = subtotal > 50000 ? 0 : 2500;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!formData.address || !formData.phone || !formData.fullName) {
      showNotification('Барлық өрістерді толтырыңыз!', 'error');
      return;
    }

    // Process order
    showNotification(`Рахмет, ${formData.fullName}! Тапсырысыңыз қабылданды 🚀`, 'success');
    setCart([]); // Clear cart
    setIsCheckingOut(false);
    navigate('/');
  };

  if (cart.length === 0 && !isCheckingOut) {
    return (
      <div className="cart-page container section" style={{ textAlign: 'center', padding: '100px 0' }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🛒</div>
        <h2>Себетіңіз бос</h2>
        <p style={{ color: 'var(--mid)', marginBottom: '30px' }}>Дүкенге барып, қажетті тауарларды таңдаңыз</p>
        <Link to="/shop" className="btn btn-primary">🛍️ Тауарларға бару</Link>
      </div>
    );
  }

  return (
    <div className="cart-page container section">
      <h1 className="section-title">{isCheckingOut ? 'Тапсырысты рәсімдеу' : 'Сіздің себетіңіз'}</h1>

      <div className="cart-layout" style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 400px', 
        gap: '40px',
        alignItems: 'start'
      }}>
        
        {!isCheckingOut ? (
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                background: 'var(--white)',
                padding: '20px',
                borderRadius: '20px',
                marginBottom: '15px',
                border: '1px solid var(--border)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
              }}>
                <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '16px' }} />
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>{item.name}</h3>
                  <p style={{ color: 'var(--mid)', fontSize: '0.85rem', marginBottom: '10px' }}>{item.category}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--light)', padding: '4px 10px', borderRadius: '8px' }}>
                      <button onClick={() => updateCartQty(item.id, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>-</button>
                      <span style={{ fontWeight: 800, minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => updateCartQty(item.id, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>+</button>
                    </div>
                    <span style={{ fontWeight: 800, color: 'var(--primary)' }}>{item.price.toLocaleString()} ₸</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '10px' }}>{(item.price * item.qty).toLocaleString()} ₸</div>
                  <button onClick={() => removeFromCart(item.id)} style={{ color: '#ef4444', background: '#fee2e2', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="checkout-form" style={{ background: 'var(--white)', padding: '30px', borderRadius: '24px', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
            <form onSubmit={handleCheckoutSubmit}>
              <div className="form-group">
                <label><User size={16} style={{ marginBottom: '-3px', marginRight: '5px' }} /> Аты-жөніңіз</label>
                <input 
                  type="text" 
                  name="fullName" 
                  value={formData.fullName} 
                  onChange={handleInputChange} 
                  placeholder="Толық атыңызды жазыңыз" 
                  required 
                />
              </div>
              <div className="form-group">
                <label><MapPin size={16} style={{ marginBottom: '-3px', marginRight: '5px' }} /> Жеткізу мекен-жайы</label>
                <input 
                  type="text" 
                  name="address" 
                  value={formData.address} 
                  onChange={handleInputChange} 
                  placeholder="Қала, көше, үй, пәтер" 
                  required 
                />
              </div>
              <div className="form-group">
                <label><Phone size={16} style={{ marginBottom: '-3px', marginRight: '5px' }} /> Телефон нөмірі</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                  placeholder="+7 (___) ___-__-__" 
                  required 
                />
              </div>
              <div className="form-group">
                <label><CreditCard size={16} style={{ marginBottom: '-3px', marginRight: '5px' }} /> Төлем түрі</label>
                <select name="payment" value={formData.payment} onChange={handleInputChange}>
                  <option value="cash">💵 Қолма-қол (курьерге)</option>
                  <option value="card">💳 Картамен онлайн</option>
                  <option value="kaspi">📱 Kaspi QR</option>
                </select>
              </div>
              
              <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
                <button type="button" onClick={() => setIsCheckingOut(false)} className="btn" style={{ flex: 1, background: 'var(--light)', color: 'var(--dark)' }}>
                  Артқа
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                  Тапсырысты аяқтау
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="cart-summary">
          <div style={{
            background: 'var(--white)',
            padding: '30px',
            borderRadius: '24px',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow)',
            position: 'sticky',
            top: '100px'
          }}>
            <h2 style={{ marginBottom: '25px', fontSize: '1.4rem' }}>Заказ жиынтығы</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <span style={{ color: 'var(--mid)' }}>Тауарлар саны:</span>
              <span style={{ fontWeight: 700 }}>{cart.reduce((a, b) => a + b.qty, 0)} дана</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <span style={{ color: 'var(--mid)' }}>Тауарлар сомасы:</span>
              <span style={{ fontWeight: 700 }}>{subtotal.toLocaleString()} ₸</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ color: 'var(--mid)' }}>Жеткізу:</span>
              <span style={{ fontWeight: 700 }}>{shipping === 0 ? <span style={{ color: 'var(--primary)' }}>Тегін</span> : `${shipping.toLocaleString()} ₸`}</span>
            </div>
            
            <div style={{ 
              borderTop: '2px dashed var(--border)', 
              paddingTop: '20px', 
              marginTop: '20px', 
              display: 'flex', 
              justifyContent: 'space-between',
              fontSize: '1.5rem',
              fontWeight: 800
            }}>
              <span>Барлығы:</span>
              <span style={{ color: 'var(--primary)' }}>{total.toLocaleString()} ₸</span>
            </div>

            {!isCheckingOut && (
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '30px', padding: '18px', fontSize: '1.1rem', justifyContent: 'center' }}
                onClick={() => setIsCheckingOut(true)}
              >
                Тапсырыс беру <Truck size={20} style={{ marginLeft: '10px' }} />
              </button>
            )}
            
            <Link to="/shop" style={{ 
              display: 'block', 
              textAlign: 'center', 
              marginTop: '20px', 
              color: 'var(--mid)',
              fontSize: '0.9rem',
              fontWeight: 600
            }}>
              ← Дүкенге қайту
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
