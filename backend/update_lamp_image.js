const fs = require('fs');
const { setupDB } = require('./db');

const updateImage = async () => {
  try {
    const db = await setupDB();
    const imagePath = 'C:\\Users\\mochi\\.gemini\\antigravity\\brain\\718d0f5f-a0ef-4e93-a8f7-d21b769082f9\\study_lamp_1787950295107.png';
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = `data:image/png;base64,${imageBuffer.toString('base64')}`;
    
    await db.run(
      'UPDATE items SET image = ? WHERE title = ?',
      [base64Image, 'Hostel Study Lamp']
    );
    console.log('Successfully updated the Hostel Study Lamp image in the database.');
  } catch (error) {
    console.error('Failed to update image:', error);
  }
};

updateImage();
