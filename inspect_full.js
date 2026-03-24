const db = require('./backend/config/db');
const fs = require('fs');

async function inspect() {
  const result = { tables: [] };
  try {
    const [tables] = await db.query('SHOW TABLES');
    for (const tableObj of tables) {
      const tableName = Object.values(tableObj)[0];
      const [cols] = await db.query(`SHOW COLUMNS FROM ${tableName}`);
      result.tables.push({ tableName, columns: cols.map(c => c.Field) });
    }
    fs.writeFileSync('db_inspect_full.json', JSON.stringify(result, null, 2));
    console.log('Inspection complete. Check db_inspect_full.json');
  } catch (e) {
    fs.writeFileSync('db_inspect_full.json', JSON.stringify({ error: e.message }, null, 2));
    console.error('Inspection failed:', e.message);
  } finally {
    process.exit();
  }
}

inspect();
