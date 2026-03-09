const fs = require('fs');
const { getDb } = require('./db');

async function init() {
  try {
    const db = await getDb();
    const schema = fs.readFileSync('./schema.sql', 'utf8');
    
    // Split by semicolon and run each statement
    const statements = schema.split(';').filter(stmt => stmt.trim());
    for (const stmt of statements) {
      await db.run(stmt);
    }
    
    console.log('Database schema created successfully.');
    
    // Insert dummy data if empty
    const { count } = await db.get('SELECT COUNT(*) as count FROM customers');
    if (count === 0) {
      console.log('Inserting dummy data...');
      await db.run(`INSERT INTO customers (account_number, issue_date, interest_rate, tenure, emi_due) VALUES ('LN-12345', '2023-01-15', 8.5, 24, 150.50)`);
      await db.run(`INSERT INTO customers (account_number, issue_date, interest_rate, tenure, emi_due) VALUES ('LN-00999', '2024-02-01', 5.0, 12, 300.00)`);
      console.log('Dummy data inserted.');
    }
    
  } catch (err) {
    console.error('Error initializing database:', err);
  }
}

init();
