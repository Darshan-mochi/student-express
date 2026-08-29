import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from './Card';
import { useAuth } from '../context/AuthContext';
import { saveItem, unsaveItem, deleteItem } from '../utils/api';

export const ItemCard = ({ item, onDelete, savedItemIds, onUnsave }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // We use local state for the heart, initialized from props
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (savedItemIds) {
      setIsSaved(savedItemIds.includes(item.id));
    }
  }, [savedItemIds, item.id]);

  const isOwner = user?.id === item.seller?.id;

  const handleToggleSave = async (e) => {
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      if (isSaved) {
        await unsaveItem(item.id);
        setIsSaved(false);
        if (onUnsave) onUnsave(item.id);
      } else {
        await saveItem(item.id);
        setIsSaved(true);
      }
    } catch (err) {
      console.error('Failed to toggle save', err);
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(e, item.id);
    }
  };

  return (
    <Card hoverable style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer', position: 'relative' }} onClick={() => navigate(`/items/${item.id}`)}>
      <div style={{ height: '200px', backgroundColor: 'var(--border)', borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
        <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        
        {/* Wishlist Button Overlay */}
        {!isOwner && (
          <button 
            onClick={handleToggleSave}
            style={{
              position: 'absolute', top: '10px', right: '10px',
              background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%',
              width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: isSaved ? 'var(--danger)' : 'var(--text-secondary)', boxShadow: 'var(--shadow-sm)'
            }}
            title={isSaved ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <svg viewBox="0 0 24 24" fill={isSaved ? "var(--danger)" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '18px', height: '18px' }}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        )}
      </div>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</h3>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ 
              backgroundColor: item.status === 'sold' ? 'var(--danger)' : 'var(--success)', 
              color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' 
            }}>
              {item.status.toUpperCase()}
            </span>
            {isOwner && onDelete && (
              <button 
                onClick={handleDelete}
                style={{ 
                  background: 'none', border: 'none', color: 'var(--danger)', 
                  cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
                title="Delete Item"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            )}
          </div>
        </div>
        <p style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.5rem' }}>₹{item.price}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          <span>{item.category} • {item.condition}</span>
          <span>{new Date(item.created_at).toLocaleDateString()}</span>
        </div>
      </div>
    </Card>
  );
};
