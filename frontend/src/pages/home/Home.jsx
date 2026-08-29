import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { getItems, deleteItem, getSavedItems } from '../../utils/api';
import { ItemCard } from '../../components/ItemCard';

export const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [recentItems, setRecentItems] = useState([]);
  const [savedItemIds, setSavedItemIds] = useState([]);

  useEffect(() => {
    getItems().then(data => setRecentItems(data.slice(0, 3)));
    if (user) {
      getSavedItems().then(items => setSavedItemIds(items.map(i => i.id))).catch(console.error);
    }
  }, [user]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(id);
        setRecentItems(recentItems.filter(item => item.id !== id));
      } catch (err) {
        alert('Failed to delete: ' + err.message);
      }
    }
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Welcome back, {user?.name.split(' ')[0]}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Your verified campus: {user?.campusId}</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/post-item')}>+ Post Item</Button>
      </div>

      <Card className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <h2>Find what you need</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Search through hundreds of items posted by students in your campus.
          </p>
          <Button variant="outline" onClick={() => navigate('/items')}>Browse Items</Button>
        </div>
      </Card>

      <div>
        <h3 style={{ marginBottom: '1rem' }}>Recently Added in Your Campus</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {recentItems.map(item => (
            <ItemCard 
              key={item.id} 
              item={item} 
              savedItemIds={savedItemIds} 
              onDelete={handleDelete} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};
