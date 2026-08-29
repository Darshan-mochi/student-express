import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

export const VerifyCampus = () => {
  const [campus, setCampus] = useState('');
  const { verifyCampus } = useAuth();
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    if (campus) {
      try {
        await verifyCampus(campus);
        navigate('/home');
      } catch (error) {
        alert(error.message);
      }
    }
  };

  return (
    <div className="container" style={{ maxWidth: '400px', marginTop: '4rem' }}>
      <Card className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', textAlign: 'center' }}>Verify Campus</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Please select your campus or hostel to see relevant listings.
        </p>
        <form onSubmit={handleVerify} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Select Campus</label>
            <select 
              value={campus} 
              onChange={(e) => setCampus(e.target.value)} 
              required
              style={{
                width: '100%', padding: '0.625rem 1rem', fontSize: '1rem',
                border: '1px solid var(--border)', borderRadius: '8px',
                backgroundColor: 'var(--bg-secondary)', outline: 'none'
              }}
            >
              <option value="" disabled>Select your campus...</option>
              <option value="lpu-bh1">LPU - Boys Hostel 1</option>
              <option value="lpu-bh2">LPU - Boys Hostel 2</option>
              <option value="lpu-gh1">LPU - Girls Hostel 1</option>
              <option value="lpu-main">LPU - Main Campus</option>
            </select>
          </div>
          <Button type="submit" variant="primary" style={{ marginTop: '1rem' }}>Verify & Continue</Button>
        </form>
      </Card>
    </div>
  );
};
