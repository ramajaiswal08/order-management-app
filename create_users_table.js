const db = require('./backend/config/db');

async function createTable() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        USER_ID INT AUTO_INCREMENT PRIMARY KEY,
        USERNAME VARCHAR(50) NOT NULL UNIQUE,
        EMAIL VARCHAR(100) NOT NULL UNIQUE,
        PASSWORD VARCHAR(255) NOT NULL,
        ROLE ENUM('user', 'admin') DEFAULT 'user',
        CREATED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Users table created successfully');
  } catch (e) {
    console.error('Failed to create users table:', e.message);
  } finally {
    process.exit();
  }
}

createTable();
