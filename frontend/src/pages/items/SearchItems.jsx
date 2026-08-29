import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getItems, deleteItem, getSavedItems } from '../../utils/api';
import { Card } from '../../components/Card';
import { ItemCard } from '../../components/ItemCard';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import './SearchItems.css';

export const SearchItems = () => {
  const [items, setItems] = useState([]);
  const [savedItemIds, setSavedItemIds] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    condition: '',
    sort: 'newest'
  });
  
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const fetchFilteredItems = () => {
    getItems(filters).then(setItems).catch(err => console.error(err));
  };

  useEffect(() => {
    fetchFilteredItems();
    if (user) {
      getSavedItems().then(items => setSavedItemIds(items.map(i => i.id))).catch(console.error);
    }
  }, [filters, user]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(id);
        setItems(items.filter(item => item.id !== id));
      } catch (err) {
        alert('Failed to delete: ' + err.message);
      }
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const clearFilters = () => {
    setFilters({ search: '', category: '', minPrice: '', maxPrice: '', condition: '', sort: 'newest' });
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Browse Items</h1>
        <Button variant="outline" onClick={() => setShowMobileFilters(!showMobileFilters)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '18px', height: '18px' }}>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          {showMobileFilters ? 'Hide Filters' : 'Filters'}
        </Button>
      </div>
      
      <div className={`search-layout-grid ${showMobileFilters ? 'with-sidebar' : ''}`}>
        {/* Filters Sidebar */}
        <div className={`filters-sidebar ${showMobileFilters ? 'show' : ''}`}>
          <Card className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'sticky', top: '100px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>Filters</h3>
              <button onClick={clearFilters} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.875rem' }}>Clear All</button>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Search</label>
              <Input 
                name="search"
                placeholder="Keywords..." 
                value={filters.search}
                onChange={handleFilterChange}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Category</label>
              <select name="category" value={filters.category} onChange={handleFilterChange} className="filter-select">
                <option value="">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Books">Books</option>
                <option value="Furniture">Furniture</option>
                <option value="Clothing">Clothing</option>
                <option value="Bicycles">Bicycles</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Condition</label>
              <select name="condition" value={filters.condition} onChange={handleFilterChange} className="filter-select">
                <option value="">Any Condition</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Min ₹</label>
                <Input type="number" name="minPrice" value={filters.minPrice} onChange={handleFilterChange} placeholder="0" />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Max ₹</label>
                <Input type="number" name="maxPrice" value={filters.maxPrice} onChange={handleFilterChange} placeholder="Any" />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Sort By</label>
              <select name="sort" value={filters.sort} onChange={handleFilterChange} className="filter-select">
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </Card>
        </div>

        {/* Results Grid */}
        <div className="results-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {items.map(item => (
              <ItemCard 
                key={item.id} 
                item={item} 
                savedItemIds={savedItemIds} 
                onDelete={handleDelete} 
              />
            ))}
            {items.length === 0 && (
              <p style={{ color: 'var(--text-secondary)' }}>No items found matching your filters.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
