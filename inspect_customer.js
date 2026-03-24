const db = require('./backend/config/db');
const fs = require('fs');

async function inspect() {
  const result = {};
  try {
    const [cols] = await db.query('SHOW COLUMNS FROM online_customer');
    result.onlineCustomerColumns = cols;
    fs.writeFileSync('db_inspect_customer.json', JSON.stringify(result, null, 2));
    console.log('Inspection complete. Check db_inspect_customer.json');
  } catch (e) {
    fs.writeFileSync('db_inspect_customer.json', JSON.stringify({ error: e.message }, null, 2));
    console.error('Inspection failed:', e.message);
  } finally {
    process.exit();
  }
}

inspect();
