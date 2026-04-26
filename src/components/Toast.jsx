import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Toast = () => {
  const { notifications } = useApp();

  return (
    <div className="notification-container" style={{
      position: 'fixed',
      top: '90px',
      right: '20px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      pointerEvents: 'none'
    }}>
      <AnimatePresence>
        {notifications.map(n => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: n.type === 'success' ? '#16a34a' : n.type === 'error' ? '#dc2626' : '#3b82f6',
              color: '#fff',
              padding: '12px 20px',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.9rem',
              fontWeight: 500,
              maxWidth: '320px',
              pointerEvents: 'auto'
            }}
          >
            {n.type === 'success' ? <CheckCircle size={18} /> : n.type === 'error' ? <AlertCircle size={18} /> : <Info size={18} />}
            <p style={{ margin: 0 }}>{n.message}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
