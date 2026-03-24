const db = require('./backend/config/db');
async function run() {
  const [rows] = await db.query('SHOW TABLES');
  console.log(rows);
  process.exit();
}
run();
