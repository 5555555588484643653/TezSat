import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ShopPage = () => {
  const { allProducts } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Барлығы');
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  const location = useLocation();
  
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    if (catParam) {
      setCategory(catParam);
    }
  }, [location]);

  useEffect(() => {
    let result = allProducts;
    
    if (category !== 'Барлығы') {
      result = result.filter(p => p.category === category);
    }
    
    if (search) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) || 
        p.category.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    setFilteredProducts(result);
  }, [search, category, allProducts]);

  const categories = ['Барлығы', 'Электроника', 'Киім', 'Үй заттары', 'Спорт', 'Кітаптар', 'Косметика'];

  return (
    <div className="shop-page container section">
      <h1 className="section-title">Тауарлар каталогы</h1>

      <div className="shop-controls" style={{ 
        display: 'flex', 
        gap: '20px', 
        marginBottom: '40px',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: 1, minWidth: '280px', position: 'relative' }}>
          <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--mid)', fontSize: '18px' }}>🔍</span>
          <input 
            type="text" 
            placeholder="Тауар іздеу..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '12px 12px 12px 45px', 
              borderRadius: '12px', 
              border: '2px solid var(--border)',
              background: 'var(--white)',
              color: 'var(--dark)'
            }}
          />
        </div>
        
        <select 
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ 
            padding: '12px 20px', 
            borderRadius: '12px', 
            border: '2px solid var(--border)',
            background: 'var(--white)',
            color: 'var(--dark)',
            minWidth: '180px'
          }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🔍</div>
          <h2>Бірде-бір тауар табылмады</h2>
          <p style={{ color: 'var(--mid)' }}>Басқа сөздермен немесе категориялармен іздеп көріңіз</p>
          <button 
            className="btn btn-primary" 
            style={{ marginTop: '20px' }}
            onClick={() => { setSearch(''); setCategory('Барлығы'); }}
          >
            Барлық тауарларды көрсету
          </button>
        </div>
      )}

    </div>
  );
};

export default ShopPage;
