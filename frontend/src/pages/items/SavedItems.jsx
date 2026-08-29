import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSavedItems, unsaveItem } from '../../utils/api';
import { ItemCard } from '../../components/ItemCard';
import { useAuth } from '../../context/AuthContext';

export const SavedItems = () => {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    fetchSavedItems();
  }, []);

  const fetchSavedItems = async () => {
    try {
      const data = await getSavedItems();
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUnsave = async (e, id) => {
    e.stopPropagation();
    try {
      await unsaveItem(id);
      setItems(items.filter(item => item.id !== id));
    } catch (err) {
      alert('Failed to remove item: ' + err.message);
    }
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h1>Your Wishlist</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {items.map(item => (
          <ItemCard 
            key={item.id} 
            item={item} 
            savedItemIds={items.map(i => i.id)} 
            onUnsave={() => {
              setItems(items.filter(i => i.id !== item.id));
            }} 
          />
        ))}
        {items.length === 0 && (
          <p style={{ color: 'var(--text-secondary)' }}>You haven't saved any items yet. Start exploring!</p>
        )}
      </div>
    </div>
  );
};
