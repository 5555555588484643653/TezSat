import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Trash2, Users, ShoppingCart, DollarSign, Package } from 'lucide-react';

const AdminPage = () => {
  const { allProducts, setCustomProducts, showNotification, addProductToDB, deleteProductFromDB, dbGetStats } = useApp();
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'Электроника',
    image: '',
    desc: ''
  });

  const [sqlStats, setSqlStats] = useState({ users: 0, orders: 0, revenue: 0 });
  useEffect(() => {
    try { setSqlStats(dbGetStats()); } catch(e) {}
  }, [allProducts]);

  const stats = [
    { label: 'Пайдаланушылар', value: sqlStats.users, icon: '👥', color: '#3b82f6' },
    { label: 'Заказдар', value: sqlStats.orders, icon: '🛒', color: '#10b981' },
    { label: 'Табыс', value: `${Number(sqlStats.revenue).toLocaleString()} ₸`, icon: '💰', color: '#f59e0b' },
    { label: 'Тауарлар', value: allProducts.length, icon: '📦', color: '#8b5cf6' },
  ];

  const handleAddProduct = (e) => {
    e.preventDefault();
    // SQLite-ке жазу
    if (addProductToDB) {
      addProductToDB({ ...newProduct });
    } else {
      const product = { ...newProduct, id: Date.now(), price: parseInt(newProduct.price) };
      setCustomProducts(prev => [...prev, product]);
    }
    setNewProduct({ name: '', price: '', category: 'Электроника', image: '', desc: '' });
    showNotification('Тауар сәтті қосылды! ✅');
  };

  const handleDeleteProduct = (id) => {
    if (!window.confirm('Бұл тауарды өшіруді растайсыз ба?')) return;
    // SQLite-тен өшіру
    if (deleteProductFromDB) {
      deleteProductFromDB(id);
    } else {
      setCustomProducts(prev => prev.filter(p => p.id !== id));
    }
    showNotification('Тауар өшірілді', 'error');
  };

  return (
    <div className="admin-page container section">
      <h1 className="section-title">Админ панель</h1>

      {/* STATS */}
      <div className="stats-grid">
        {stats.map(stat => (
          <div key={stat.label} className="stat-card">
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>
              {stat.icon}
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{stat.value}</div>
            <div style={{ color: 'var(--mid)', fontSize: '0.9rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
        {/* ADD PRODUCT FORM */}
        <div className="admin-section" style={{
          background: 'var(--white)',
          padding: '30px',
          borderRadius: '20px',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow)'
        }}>
          <h2 style={{ marginBottom: '20px' }}>Тауар қосу</h2>
          <form onSubmit={handleAddProduct}>
            <div className="form-group">
              <label>Атауы</label>
              <input 
                type="text" 
                required 
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Бағасы (₸)</label>
              <input 
                type="number" 
                required 
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Категория</label>
              <select 
                value={newProduct.category}
                onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
              >
                <option value="Электроника">Электроника</option>
                <option value="Киім">Киім</option>
                <option value="Үй заттары">Үй заттары</option>
                <option value="Спорт">Спорт</option>
                <option value="Кітаптар">Кітаптар</option>
              </select>
            </div>
            <div className="form-group">
              <label>Фото URL</label>
              <input 
                type="text" 
                value={newProduct.image}
                onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                placeholder="https://images.unsplash.com/..."
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              ➕ Қосу
            </button>
          </form>
        </div>

        {/* PRODUCTS TABLE */}
        <div className="admin-section" style={{
          background: 'var(--white)',
          padding: '30px',
          borderRadius: '20px',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow)',
          overflowX: 'auto'
        }}>
          <h2 style={{ marginBottom: '20px' }}>Тауарлар тізімі</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Тауар</th>
                <th>Бағасы</th>
                <th>Категория</th>
                <th>Әрекет</th>
              </tr>
            </thead>
            <tbody>
              {allProducts.map(p => (
                <tr key={p.id}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={p.image} alt="" style={{ width: '32px', height: '32px', borderRadius: '4px', objectFit: 'cover' }} />
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                  </td>
                  <td>{p.price.toLocaleString()} ₸</td>
                  <td><span className="product-cat" style={{ margin: 0 }}>{p.category}</span></td>
                  <td>
                    <button 
                      onClick={() => handleDeleteProduct(p.id)}
                      className="btn-del"
                    >
                      🗑️ Өшіру
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
