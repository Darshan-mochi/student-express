import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getItemById, markItemSold, deleteItem, saveItem, unsaveItem, getSavedItems } from '../../utils/api';
import { Button } from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { Chat } from '../chat/Chat';

export const ItemDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    getItemById(id).then(setItem);
    if (user) {
      getSavedItems().then(items => {
        setIsSaved(items.some(i => i.id === parseInt(id)));
      });
    }
  }, [id, user]);

  const toggleSave = async () => {
    try {
      if (isSaved) {
        await unsaveItem(id);
        setIsSaved(false);
      } else {
        await saveItem(id);
        setIsSaved(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!item) return <div className="container">Loading...</div>;

  const isOwner = user?.name === item.seller.name;

  return (
    <div className="container" style={{ maxWidth: '1100px' }}>
      <Button variant="ghost" onClick={() => navigate(-1)} style={{ marginBottom: '2rem' }}>
        &larr; Back to Items
      </Button>

      <div className="item-details-grid">
        {/* Left Column: Image Media & Description (Sticky) */}
        <div className="sticky-sidebar">
          <div className="sticky-image-container">
            <img src={item.image} alt={item.title} />
          </div>
          
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '20px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Description</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '1.05rem' }}>
              {item.description}
            </p>
          </div>
        </div>

        {/* Right Column: Info & Actions */}
        <div style={{ paddingBottom: '4rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <p style={{ fontSize: '1rem', color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {item.category}
                </p>
                {!isOwner && (
                  <button 
                    onClick={toggleSave}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: isSaved ? 'var(--danger)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    title={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  >
                    <svg viewBox="0 0 24 24" fill={isSaved ? 'var(--danger)' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px' }}>
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                )}
              </div>
              <span style={{ 
                backgroundColor: item.status === 'sold' ? 'var(--danger)' : 'var(--success)', 
                color: 'white', padding: '0.25rem 0.75rem', borderRadius: '16px', fontSize: '0.875rem', fontWeight: 'bold' 
              }}>
                {item.status.toUpperCase()}
              </span>
            </div>
            
            <h1 style={{ fontSize: '3rem', lineHeight: '1.1', margin: 0 }}>{item.title}</h1>
            
            <h2 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', margin: '0.5rem 0' }}>₹{item.price}</h2>
          </div>

          <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', padding: '1.5rem 0', borderTop: '1px solid var(--border)' }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Condition</p>
              <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>{item.condition}</p>
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Posted</p>
              <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>{new Date(item.created_at).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Seller Card */}
          <div className="seller-card">
            <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Seller Information</h4>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                {item.seller.name.charAt(0)}
              </div>
              <div>
                <p style={{ fontWeight: '600', fontSize: '1.125rem' }}>{item.seller.name}</p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  {item.seller.campus}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {!isOwner && item.status !== 'sold' && (
                <Button variant="primary" size="lg" style={{ flex: 1 }} onClick={() => setShowChat(!showChat)}>
                  {showChat ? 'Close Chat' : 'Chat with Seller'}
                </Button>
              )}
              {isOwner && item.status !== 'sold' && (
                <Button variant="outline" size="lg" style={{ flex: 1 }} onClick={async () => {
                  await markItemSold(item.id);
                  setItem({...item, status: 'sold'});
                  alert('Marked as sold!');
                }}>
                  Mark as Sold
                </Button>
              )}
              {isOwner && (
                <Button variant="outline" size="lg" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={async () => {
                  if (window.confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
                    try {
                      await deleteItem(item.id);
                      alert('Item deleted successfully!');
                      navigate('/items');
                    } catch (err) {
                      alert('Failed to delete item: ' + err.message);
                    }
                  }
                }}>
                  Delete
                </Button>
              )}
            </div>
          </div>

          {/* Embedded Chat */}
          {showChat && (
            <div style={{ marginTop: '2rem', animation: 'fadeIn 0.3s ease-out' }}>
              <Chat embedded={true} explicitItemId={item.id} explicitOtherUserId={item.seller.id} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
