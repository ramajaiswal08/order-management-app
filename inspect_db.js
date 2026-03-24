const db = require('./backend/config/db');
const fs = require('fs');

async function inspect() {
  const result = {};
  try {
    const [cols] = await db.query('SHOW COLUMNS FROM USERS');
    result.usersColumns = cols;
    const [tables] = await db.query('SHOW TABLES');
    result.tables = tables;
    fs.writeFileSync('db_inspect.json', JSON.stringify(result, null, 2));
    console.log('Inspection complete. Check db_inspect.json');
  } catch (e) {
    fs.writeFileSync('db_inspect.json', JSON.stringify({ error: e.message }, null, 2));
    console.error('Inspection failed:', e.message);
  } finally {
    process.exit();
  }
}

inspect();
