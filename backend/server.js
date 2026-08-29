const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const { setupDB } = require('./db');
const { authenticate, JWT_SECRET } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

let db;

setupDB().then((database) => {
  db = database;
  console.log('SQLite DB initialized');
}).catch(console.error);

// --- AUTHENTICATION ROUTES ---

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing required fields' });
  
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await db.run(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );
    const user = { id: result.lastID, name, email, is_verified: 0 };
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user, token });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });
    
    const safeUser = { id: user.id, name: user.name, email: user.email, campus: user.campus, is_verified: user.is_verified };
    const token = jwt.sign(safeUser, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: safeUser, token });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/verify', authenticate, async (req, res) => {
  const { campus } = req.body;
  try {
    await db.run('UPDATE users SET campus = ?, is_verified = 1 WHERE id = ?', [campus, req.user.id]);
    const updatedUser = await db.get('SELECT id, name, email, campus, is_verified FROM users WHERE id = ?', [req.user.id]);
    const token = jwt.sign(updatedUser, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: updatedUser, token });
  } catch (error) {
    res.status(500).json({ error: 'Failed to verify campus' });
  }
});

app.get('/api/auth/me', authenticate, async (req, res) => {
  try {
    const user = await db.get('SELECT id, name, email, campus, is_verified FROM users WHERE id = ?', [req.user.id]);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// --- ITEM ROUTES ---

app.get('/api/items', authenticate, async (req, res) => {
  try {
    const { category, minPrice, maxPrice, condition, search, sort } = req.query;
    
    let query = `
      SELECT items.*, users.name as seller_name, users.campus as seller_campus 
      FROM items 
      JOIN users ON items.seller_id = users.id 
      WHERE 1=1
    `;
    const params = [];
    
    if (category) {
      query += ` AND items.category = ?`;
      params.push(category);
    }
    if (minPrice) {
      query += ` AND items.price >= ?`;
      params.push(parseFloat(minPrice));
    }
    if (maxPrice) {
      query += ` AND items.price <= ?`;
      params.push(parseFloat(maxPrice));
    }
    if (condition) {
      query += ` AND items.condition = ?`;
      params.push(condition);
    }
    if (search) {
      query += ` AND (items.title LIKE ? OR items.description LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`);
    }
    
    if (sort === 'price_asc') {
      query += ` ORDER BY items.price ASC`;
    } else if (sort === 'price_desc') {
      query += ` ORDER BY items.price DESC`;
    } else {
      query += ` ORDER BY items.created_at DESC`;
    }

    const items = await db.all(query, params);
    
    const formattedItems = items.map(item => ({
      ...item,
      seller: { id: item.seller_id, name: item.seller_name, campus: item.seller_campus }
    }));
    
    res.json(formattedItems);
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

app.post('/api/items', authenticate, async (req, res) => {
  const { title, price, category, condition, description, image } = req.body;
  const mockImage = image || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400';
  
  try {
    const result = await db.run(
      'INSERT INTO items (title, price, category, condition, description, image, seller_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, price, category, condition, description, mockImage, req.user.id]
    );
    res.status(201).json({ id: result.lastID, title, price, category });
  } catch (error) {
    res.status(500).json({ error: 'Failed to post item' });
  }
});

app.get('/api/items/:id', authenticate, async (req, res) => {
  try {
    const item = await db.get(`
      SELECT items.*, users.name as seller_name, users.campus as seller_campus 
      FROM items 
      JOIN users ON items.seller_id = users.id 
      WHERE items.id = ?
    `, [req.params.id]);
    
    if (!item) return res.status(404).json({ error: 'Item not found' });
    
    res.json({
      ...item,
      seller: { id: item.seller_id, name: item.seller_name, campus: item.seller_campus }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/items/:id/sold', authenticate, async (req, res) => {
  try {
    const item = await db.get('SELECT seller_id FROM items WHERE id = ?', [req.params.id]);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    if (item.seller_id !== req.user.id) return res.status(403).json({ error: 'Unauthorized' });
    
    await db.run('UPDATE items SET status = ? WHERE id = ?', ['sold', req.params.id]);
    res.json({ success: true, message: 'Item marked as sold' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/items/:id', authenticate, async (req, res) => {
  try {
    const item = await db.get('SELECT seller_id FROM items WHERE id = ?', [req.params.id]);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    if (item.seller_id !== req.user.id) return res.status(403).json({ error: 'Unauthorized' });
    
    await db.run('DELETE FROM items WHERE id = ?', [req.params.id]);
    await db.run('DELETE FROM messages WHERE item_id = ?', [req.params.id]);
    
    res.json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// --- CHAT ROUTES ---

app.get('/api/chat/:itemId/:otherUserId', authenticate, async (req, res) => {
  try {
    const messages = await db.all(`
      SELECT messages.*, users.name as sender_name 
      FROM messages 
      JOIN users ON messages.sender_id = users.id 
      WHERE item_id = ? 
      AND (
        (sender_id = ? AND receiver_id = ?) OR 
        (sender_id = ? AND receiver_id = ?)
      )
      ORDER BY created_at ASC
    `, [req.params.itemId, req.user.id, req.params.otherUserId, req.params.otherUserId, req.user.id]);
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

app.post('/api/chat/:itemId/:otherUserId', authenticate, async (req, res) => {
  const { text } = req.body;
  try {
    const result = await db.run(
      'INSERT INTO messages (sender_id, receiver_id, item_id, text) VALUES (?, ?, ?, ?)',
      [req.user.id, req.params.otherUserId, req.params.itemId, text]
    );
    res.status(201).json({ id: result.lastID, text });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message' });
  }
});
app.get('/api/chat/inbox', authenticate, async (req, res) => {
  try {
    const inbox = await db.all(`
      SELECT 
        m.item_id, 
        i.title as item_title,
        MAX(m.created_at) as last_message_date,
        u.id as other_user_id,
        u.name as other_user_name
      FROM messages m
      JOIN items i ON m.item_id = i.id
      JOIN users u ON (CASE WHEN m.sender_id = ? THEN m.receiver_id ELSE m.sender_id END) = u.id
      WHERE m.sender_id = ? OR m.receiver_id = ?
      GROUP BY m.item_id, other_user_id
      ORDER BY last_message_date DESC
    `, [req.user.id, req.user.id, req.user.id]);
    
    res.json(inbox);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch inbox' });
  }
});

// --- ANALYTICS ROUTES ---

app.get('/api/analytics', authenticate, async (req, res) => {
  try {
    const categoryStats = await db.all(`
      SELECT category as name, COUNT(*) as value
      FROM items
      GROUP BY category
    `);
    
    const statusStats = await db.all(`
      SELECT status as name, COUNT(*) as value
      FROM items
      GROUP BY status
    `);
    
    res.json({ categoryStats, statusStats });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// --- SAVED ITEMS ROUTES ---

app.post('/api/items/:itemId/save', authenticate, async (req, res) => {
  try {
    await db.run(
      'INSERT INTO saved_items (user_id, item_id) VALUES (?, ?)',
      [req.user.id, req.params.itemId]
    );
    res.status(201).json({ success: true });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT') {
      return res.status(400).json({ error: 'Item already saved' });
    }
    res.status(500).json({ error: 'Failed to save item' });
  }
});

app.delete('/api/items/:itemId/save', authenticate, async (req, res) => {
  try {
    await db.run(
      'DELETE FROM saved_items WHERE user_id = ? AND item_id = ?',
      [req.user.id, req.params.itemId]
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to unsave item' });
  }
});

app.get('/api/users/saved', authenticate, async (req, res) => {
  try {
    const items = await db.all(`
      SELECT items.*, users.name as seller_name, users.campus as seller_campus 
      FROM saved_items 
      JOIN items ON saved_items.item_id = items.id 
      JOIN users ON items.seller_id = users.id 
      WHERE saved_items.user_id = ?
      ORDER BY saved_items.created_at DESC
    `, [req.user.id]);
    
    const formattedItems = items.map(item => ({
      ...item,
      seller: { id: item.seller_id, name: item.seller_name, campus: item.seller_campus }
    }));
    
    res.json(formattedItems);
  } catch (error) {
    console.error('Error fetching saved items:', error);
    res.status(500).json({ error: 'Failed to fetch saved items' });
  }
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
