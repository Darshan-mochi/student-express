import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getInbox } from '../../utils/api';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const Inbox = () => {
  const [conversations, setConversations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getInbox().then(setConversations).catch(console.error);
  }, []);

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '2rem' }}>Your Messages</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {conversations.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>You don't have any messages yet.</p>
        ) : (
          conversations.map(conv => (
            <Card key={`${conv.item_id}-${conv.other_user_id}`} hoverable style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate(`/chat/${conv.item_id}/${conv.other_user_id}`)}>
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>{conv.other_user_name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Regarding: {conv.item_title}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
                  {new Date(conv.last_message_date).toLocaleDateString()}
                </p>
                <Button variant="outline" size="sm">Open Chat</Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
