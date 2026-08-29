import React from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Button } from '../../components/Button';
import { useAuth } from '../../context/AuthContext';

export const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '6rem' }}>
      <h1 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>
        CampusCart
      </h1>
      <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem' }}>
        The easiest way to buy, sell, and rent items within your college campus. Verified students, safe transactions.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Button variant="primary" size="lg" onClick={() => navigate('/signup')}>Get Started</Button>
        <Button variant="outline" size="lg" onClick={() => navigate('/login')}>Log In</Button>
      </div>
    </div>
  );
};
