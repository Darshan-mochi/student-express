const { setupDB } = require('./db');
const bcrypt = require('bcryptjs');

const dummyData = async () => {
  try {
    const db = await setupDB();
    console.log('Connected to DB');

    // Create 3 dummy users
    const hash = await bcrypt.hash('password123', 10);
    
    // Insert Users
    await db.run('INSERT OR IGNORE INTO users (id, name, email, password, campus, is_verified) VALUES (?, ?, ?, ?, ?, ?)', [1, 'Alice Smith', 'alice@lpu.in', hash, 'LPU - Girls Hostel 1', 1]);
    await db.run('INSERT OR IGNORE INTO users (id, name, email, password, campus, is_verified) VALUES (?, ?, ?, ?, ?, ?)', [2, 'Bob Jones', 'bob@lpu.in', hash, 'LPU - Boys Hostel 1', 1]);
    await db.run('INSERT OR IGNORE INTO users (id, name, email, password, campus, is_verified) VALUES (?, ?, ?, ?, ?, ?)', [3, 'Charlie Brown', 'charlie@lpu.in', hash, 'LPU - Main Campus', 1]);

    // Insert Items
    const items = [
      {
        title: 'Engineering Mathematics Vol 1',
        price: 350,
        category: 'Books & Study Materials',
        condition: 'Good',
        description: 'Hardly used, no markings inside.',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400',
        seller_id: 1,
        status: 'available'
      },
      {
        title: 'Sony WH-1000XM4 Headphones',
        price: 15000,
        category: 'Electronics',
        condition: 'Like New',
        description: 'Used for a month, comes with original box.',
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=400',
        seller_id: 2,
        status: 'available'
      },
      {
        title: 'Hostel Study Lamp',
        price: 250,
        category: 'Furniture & Hostel Essentials',
        condition: 'Fair',
        description: 'Rechargeable LED lamp, works perfectly.',
        image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e9d15?auto=format&fit=crop&q=80&w=400',
        seller_id: 1,
        status: 'sold'
      },
      {
        title: 'Firefox Mountain Bike',
        price: 4500,
        category: 'Cycles & Mobility',
        condition: 'Good',
        description: 'Great for getting around campus quickly. Just serviced.',
        image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=400',
        seller_id: 3,
        status: 'available'
      },
      {
        title: 'Scientific Calculator fx-991EX',
        price: 800,
        category: 'Electronics',
        condition: 'Like New',
        description: 'Barely used, fully functional.',
        image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&q=80&w=400',
        seller_id: 2,
        status: 'available'
      }
    ];

    for (const item of items) {
      await db.run(
        'INSERT INTO items (title, price, category, condition, description, image, seller_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [item.title, item.price, item.category, item.condition, item.description, item.image, item.seller_id, item.status]
      );
    }
    
    console.log('Database seeded with dummy data successfully!');
  } catch (err) {
    console.error('Error seeding DB:', err);
  }
};

dummyData();
