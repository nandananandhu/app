const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let dbPromise = null;

async function getDb() {
  if (!dbPromise) {
    dbPromise = open({
      filename: './database.sqlite',
      driver: sqlite3.Database
    });
  }
  return dbPromise;
}

module.exports = {
  query: async (text, params) => {
    const db = await getDb();
    
    // Convert PostgreSQL $1, $2 to SQLite ? OR use them if they match.
    // SQLite uses ?, ?1, :name, @name, $name.
    // To make it easy, we will just use the run/all methods.
    // If the text starts with SELECT, use all, else use run.
    const isSelect = text.trim().toUpperCase().startsWith('SELECT');
    
    // Convert $1, $2 to ?
    let sqliteText = text.replace(/\$\d+/g, '?');
    
    // SQLite doesn't natively support RETURNING in the same way for run() easily with the sqlite library out of the box to get the row, 
    // but sqlite3 3.35+ supports RETURNING. We can use db.all() for statements with RETURNING.
    const hasReturning = sqliteText.toUpperCase().includes('RETURNING');

    try {
      if (isSelect || hasReturning) {
        const rows = await db.all(sqliteText, params);
        return { rows };
      } else {
        const result = await db.run(sqliteText, params);
        return { rows: [], lastID: result.lastID, changes: result.changes };
      }
    } catch (err) {
      console.error('Database Error:', err);
      throw err;
    }
  },
  getDb
};
