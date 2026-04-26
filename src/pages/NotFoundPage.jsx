import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFoundPage = () => {
  return (
    <div className="container section" style={{ textAlign: 'center', padding: '100px 24px' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 style={{ fontSize: '6rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '20px' }}>404</h1>
        <h2 style={{ fontSize: '2rem', marginBottom: '24px' }}>Кешіріңіз, бет табылмады 🕵️‍♂️</h2>
        <p style={{ color: 'var(--mid)', marginBottom: '40px', fontSize: '1.1rem' }}>
          Сіз іздеген бет жоқ немесе басқа жаққа жылжытылған болуы мүмкін.
        </p>
        <Link to="/" className="btn btn-primary">
          Басты бетке оралу
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
