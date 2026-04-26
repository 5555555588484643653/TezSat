import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Toast from './Toast';

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      <main>
        {children}
      </main>
      <Footer />
      <Toast />
    </>
  );
};

export default Layout;
