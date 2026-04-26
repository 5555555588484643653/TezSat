import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="logo">ShopKZ</div>
          <p>Қазақстандық ең үздік онлайн дүкен</p>
        </div>
        <div className="footer-links">
          <h4>Сілтемелер</h4>
          <Link to="/">Басты бет</Link>
          <Link to="/shop">Тауарлар</Link>
          <Link to="/cart">Себет</Link>
          <Link to="/admin">Админ</Link>
        </div>
        <div className="footer-contact">
          <h4>Байланыс</h4>
          <p>info@shopkz.kz</p>
          <p>+7 700 000 0000</p>
          <p>Астана, Қазақстан</p>
        </div>
      </div>
      <div className="footer-bottom">© 2025 ShopKZ. Барлық құқықтар қорғалған.</div>
    </footer>
  );
};

export default Footer;
