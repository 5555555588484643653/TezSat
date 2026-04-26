import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initDB, saveDB,
  dbGetUserByEmail, dbCreateUser,
  dbGetCustomProducts, dbAddProduct, dbDeleteProduct,
  dbGetOrders, dbCreateOrder, dbGetStats
} from '../db/database';

const AppContext = createContext();

export const DEFAULT_PRODUCTS = [
  { id: 1, name: 'iPhone 15 Pro Max', price: 680000, category: 'Электроника', image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=800&q=80', desc: 'Titanium design, A17 Pro chip, customizable Action button, and a more versatile Pro camera system.' },
  { id: 2, name: 'Samsung Galaxy S24 Ultra', price: 580000, category: 'Электроника', image: 'https://images.unsplash.com/photo-1707241215104-e53f1ee53381?auto=format&fit=crop&w=800&q=80', desc: 'Meet Galaxy S24 Ultra, the ultimate form of Galaxy Ultra with a new titanium exterior and a 6.8" flat display.' },
  { id: 3, name: 'AirPods Max', price: 280000, category: 'Электроника', image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=800&q=80', desc: 'The ultimate listening experience. High-fidelity audio and Industry-leading Active Noise Cancellation.' },
  { id: 4, name: 'MacBook Pro M3', price: 950000, category: 'Электроника', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80', desc: 'The most advanced chips ever built for a personal computer. Up to 22 hours of battery life.' },
  { id: 5, name: 'Nike Air Jordan 1', price: 85000, category: 'Киім', image: 'https://images.unsplash.com/photo-1597043530272-d87b7466e23b?auto=format&fit=crop&w=800&q=80', desc: "Familiar but always fresh, the iconic Air Jordan 1 is remastered for today's sneakerhead culture." },
  { id: 6, name: 'North Face Puffer', price: 125000, category: 'Киім', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80', desc: 'A classic down jacket that provides warmth and comfort in the coldest conditions.' },
  { id: 7, name: "Levi's 501 Original", price: 32000, category: 'Киім', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80', desc: 'The original blue jean since 1873. The straight fit and iconic button fly.' },
  { id: 8, name: "De'Longhi Coffee Maker", price: 185000, category: 'Үй заттары', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80', desc: "Brew your favorite coffee beverages at home with the De'Longhi espresso machine." },
  { id: 9, name: 'Dyson V15 Detect', price: 340000, category: 'Үй заттары', image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80', desc: 'The most powerful, intelligent cordless vacuum. Engineered for whole-home deep cleans.' },
  { id: 10, name: 'Lululemon Yoga Mat', price: 35000, category: 'Спорт', image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=800&q=80', desc: 'The reversible mat 5mm. A natural rubber base gives you plenty of cushioning.' },
  { id: 11, name: 'Specialized Road Bike', price: 450000, category: 'Спорт', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80', desc: 'High performance road bike for serious enthusiasts and competitive racing.' },
  { id: 12, name: 'Apple Watch Ultra 2', price: 420000, category: 'Электроника', image: 'https://images.unsplash.com/photo-1695642738722-1209b556f081?auto=format&fit=crop&w=800&q=80', desc: 'The most rugged and capable Apple Watch. Designed for endurance, exploration, and adventure.' },
];

export const AppProvider = ({ children }) => {
  const [dbReady, setDbReady] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => JSON.parse(localStorage.getItem('currentUser') || 'null'));
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('likedProducts') || '[]'));
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [customProducts, setCustomProducts] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // SQLite іске қосу
  useEffect(() => {
    initDB().then(() => {
      // SQLite-тен custom products жүктеу
      const sqlProds = dbGetCustomProducts();
      setCustomProducts(sqlProds);
      setDbReady(true);
    }).catch(err => {
      console.error('SQLite error:', err);
      setDbReady(true); // қате болса да жоба жұмыс істесін
    });
  }, []);

  // Cart -> localStorage (өзгермеді)
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Wishlist -> localStorage (өзгермеді)
  useEffect(() => {
    localStorage.setItem('likedProducts', JSON.stringify(wishlist));
  }, [wishlist]);

  // DarkMode -> localStorage (өзгермеді)
  useEffect(() => {
    localStorage.setItem('darkMode', isDarkMode);
    if (isDarkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
  }, [isDarkMode]);

  // CurrentUser -> localStorage (өзгермеді)
  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  const allProducts = [...DEFAULT_PRODUCTS, ...customProducts];

  // ===== CART (өзгермеді) =====
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showNotification(`${product.name} себетке қосылды! 🛒`);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  // ===== WISHLIST (өзгермеді) =====
  const toggleWishlist = (id) => {
    setWishlist(prev => {
      if (prev.includes(id)) {
        showNotification('Таңдаулылардан алынды', 'error');
        return prev.filter(item => item !== id);
      } else {
        showNotification('Таңдаулыларға қосылды ❤️', 'success');
        return [...prev, id];
      }
    });
  };

  // ===== NOTIFICATIONS (өзгермеді) =====
  const showNotification = (message, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  // ===== LOGOUT (өзгермеді) =====
  const logout = () => {
    setCurrentUser(null);
    showNotification('Сәтті шықтыңыз 👋');
  };

  // ===== LOGIN - SQLite арқылы тексеру =====
  const loginWithDB = (email, password) => {
    if (!dbReady) return false;
    const user = dbGetUserByEmail(email);
    return user && user.password === password ? user : null;
  };

  // ===== REGISTER - SQLite-ке жазу =====
  const registerWithDB = (userData) => {
    if (!dbReady) return { success: false };
    const existing = dbGetUserByEmail(userData.email);
    if (existing) return { success: false, error: 'exists' };
    return dbCreateUser(userData);
  };

  // ===== CUSTOM PRODUCTS - SQLite арқылы =====
  const setCustomProductsWithDB = (updater) => {
    // AdminPage setCustomProducts(prev => [...prev, product]) үшін
    if (typeof updater === 'function') {
      setCustomProducts(prev => {
        const next = updater(prev);
        return next;
      });
    } else {
      setCustomProducts(updater);
    }
  };

  const addProductToDB = (product) => {
    const saved = dbAddProduct(product);
    setCustomProducts(prev => [...prev, saved]);
  };

  const deleteProductFromDB = (id) => {
    dbDeleteProduct(id);
    setCustomProducts(prev => prev.filter(p => p.id !== id));
  };

  // ===== ORDER - SQLite-ке жазу =====
  const saveOrderToDB = (total) => {
    if (!dbReady || !currentUser) return;
    dbCreateOrder({
      userEmail: currentUser.email,
      userName: currentUser.name,
      total,
    });
  };

  const value = {
    currentUser, setCurrentUser,
    cart, setCart,
    wishlist,
    isDarkMode, setIsDarkMode,
    allProducts,
    customProducts,
    setCustomProducts: setCustomProductsWithDB,
    notifications,
    addToCart, removeFromCart, updateCartQty,
    toggleWishlist,
    showNotification,
    logout,
    // SQLite функциялары
    dbReady,
    loginWithDB,
    registerWithDB,
    addProductToDB,
    deleteProductFromDB,
    saveOrderToDB,
    dbGetOrders,
    dbGetStats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
