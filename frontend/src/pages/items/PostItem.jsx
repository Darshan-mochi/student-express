import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card } from '../../components/Card';
import { createItem } from '../../utils/api';

export const PostItem = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    condition: '',
    description: '',
    image: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createItem(formData);
      alert('Item posted successfully!');
      navigate('/items');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '600px', marginTop: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Post a New Item</h1>
      <Card className="glass-panel" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', alignItems: 'center' }}>
            <label htmlFor="image-upload" style={{ 
              width: '100%', 
              height: '250px', 
              border: '2px dashed var(--primary)', 
              borderRadius: '12px', 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer',
              backgroundColor: 'var(--bg-secondary)',
              overflow: 'hidden',
              position: 'relative'
            }}>
              {formData.image ? (
                <img src={formData.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <>
                  <span style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>📷</span>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Click here to upload product image</span>
                </>
              )}
            </label>
            <input 
              id="image-upload" 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              style={{ display: 'none' }} 
            />
          </div>

          <Input 
            label="Item Title" 
            name="title"
            placeholder="What are you selling/renting?" 
            value={formData.title}
            onChange={handleChange}
            required
          />

          <Input 
            label="Price (₹)" 
            name="price"
            type="number" 
            placeholder="0.00" 
            value={formData.price}
            onChange={handleChange}
            required
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Category</label>
            <select 
              name="category"
              value={formData.category} 
              onChange={handleChange} 
              required
              style={{
                width: '100%', padding: '0.625rem 1rem', fontSize: '1rem',
                border: '1px solid var(--border)', borderRadius: '8px',
                backgroundColor: 'var(--bg-secondary)', outline: 'none'
              }}
            >
              <option value="" disabled>Select category</option>
              <option value="Books & Study Materials">Books & Study Materials</option>
              <option value="Electronics">Electronics</option>
              <option value="Furniture & Hostel Essentials">Furniture & Hostel Essentials</option>
              <option value="Cycles & Mobility">Cycles & Mobility</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Condition</label>
            <select 
              name="condition"
              value={formData.condition} 
              onChange={handleChange} 
              required
              style={{
                width: '100%', padding: '0.625rem 1rem', fontSize: '1rem',
                border: '1px solid var(--border)', borderRadius: '8px',
                backgroundColor: 'var(--bg-secondary)', outline: 'none'
              }}
            >
              <option value="" disabled>Select condition</option>
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Description</label>
            <textarea 
              name="description"
              placeholder="Describe your item, pick-up location, availability..." 
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
              style={{
                width: '100%', padding: '0.625rem 1rem', fontSize: '1rem',
                border: '1px solid var(--border)', borderRadius: '8px',
                backgroundColor: 'var(--bg-secondary)', outline: 'none',
                resize: 'vertical', fontFamily: 'var(--font-sans)'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <Button type="button" variant="outline" style={{ flex: 1 }} onClick={() => navigate(-1)}>Cancel</Button>
            <Button type="submit" variant="primary" style={{ flex: 1 }}>Publish Item</Button>
          </div>

        </form>
      </Card>
    </div>
  );
};
