import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { getMessages, sendMessage, getItemById } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

export const Chat = ({ embedded = false, explicitItemId, explicitOtherUserId }) => {
  const params = useParams();
  const itemId = explicitItemId || params.itemId || params.id;
  const otherUserId = explicitOtherUserId || params.otherUserId;
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [item, setItem] = useState(null);

  useEffect(() => {
    getItemById(itemId).then(setItem).catch(console.error);
    if (otherUserId) {
      getMessages(itemId, otherUserId).then(setMessages).catch(console.error);
    }
  }, [itemId, otherUserId]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (newMessage.trim() && item && otherUserId) {
      try {
        await sendMessage(itemId, otherUserId, newMessage);
        setNewMessage('');
        
        const updatedMessages = await getMessages(itemId, otherUserId);
        setMessages(updatedMessages);
      } catch (error) {
        alert(error.message);
      }
    }
  };

  if (!item || !otherUserId) return <div className="container">Loading chat...</div>;

  // Determine the name of the person we are chatting with
  let chatPartnerName = "User";
  if (user.id !== item.seller.id) {
    // If we are NOT the seller, the partner is the seller
    chatPartnerName = item.seller.name;
  } else {
    // If we ARE the seller, the partner is the buyer. Extract from messages if available.
    const partnerMessage = messages.find(m => m.sender_id !== user.id);
    if (partnerMessage) chatPartnerName = partnerMessage.sender_name;
    else chatPartnerName = "Buyer"; 
  }

  if (!item) return <div className="container">Loading chat...</div>;

  return (
    <div className={!embedded ? "container" : ""} style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', height: embedded ? '500px' : 'calc(100vh - 120px)' }}>
      {!embedded && <h1 style={{ marginBottom: '1rem' }}>Messages</h1>}
      
      <Card className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* Chat Header */}
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {chatPartnerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1rem' }}>{chatPartnerName}</h3>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Regarding: {item.title}</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: '#f8fafc' }}>
          {messages.map(msg => {
            const isMe = msg.sender_id === user.id;
            return (
              <div key={msg.id} style={{ 
                alignSelf: isMe ? 'flex-end' : 'flex-start',
                backgroundColor: isMe ? 'var(--primary)' : 'white',
                color: isMe ? 'white' : 'var(--text-primary)',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                maxWidth: '70%',
                boxShadow: 'var(--shadow-sm)',
                border: isMe ? 'none' : '1px solid var(--border)'
              }}>
                {msg.text}
              </div>
            );
          })}
        </div>

        {/* Input Area */}
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border)', backgroundColor: 'white' }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem' }}>
            <Input 
              placeholder="Type a message..." 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              style={{ flex: 1 }}
            />
            <Button type="submit" variant="primary">Send</Button>
          </form>
        </div>

      </Card>
    </div>
  );
};
