const db = require('./backend/config/db');
const fs = require('fs');

async function inspect() {
  const result = { found: [] };
  try {
    const [tables] = await db.query('SHOW TABLES');
    for (const tableObj of tables) {
      const tableName = Object.values(tableObj)[0];
      const [cols] = await db.query(`SHOW COLUMNS FROM ${tableName}`);
      for (const col of cols) {
        if (col.Field.toLowerCase().includes('pass') || col.Field.toLowerCase().includes('pwd') || col.Field.toLowerCase().includes('secret')) {
          result.found.push({ table: tableName, column: col.Field });
        }
      }
    }
    fs.writeFileSync('db_pass_search.json', JSON.stringify(result, null, 2));
    console.log('Search complete. Check db_pass_search.json');
  } catch (e) {
    fs.writeFileSync('db_pass_search.json', JSON.stringify({ error: e.message }, null, 2));
  } finally {
    process.exit();
  }
}

inspect();
