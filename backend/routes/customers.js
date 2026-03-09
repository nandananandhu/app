const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /customers: Fetch all loan records
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM customers ORDER BY issue_date DESC');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error('Error fetching customers:', err);
    res.status(500).json({ success: false, error: 'Server error retrieving customers' });
  }
});

// POST /customers: (Optional) Add a new customer
router.post('/', async (req, res) => {
  const { account_number, issue_date, interest_rate, tenure, emi_due } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO customers (account_number, issue_date, interest_rate, tenure, emi_due) VALUES (?, ?, ?, ?, ?) RETURNING *',
      [account_number, issue_date, interest_rate, tenure, emi_due]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('Error creating customer:', err);
    res.status(500).json({ success: false, error: 'Server error creating customer' });
  }
});

module.exports = router;
