const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /payments: Handle EMI submission logic
router.post('/', async (req, res) => {
  const { account_number, payment_amount } = req.body;
  
  try {
    // First, find the customer by account number
    const customerResult = await db.query('SELECT id FROM customers WHERE account_number = ?', [account_number]);
    
    if (customerResult.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Customer not found with the provided account number' });
    }
    
    const customerId = customerResult.rows[0].id;
    const paymentDate = new Date().toISOString().split('T')[0]; // Current date (YYYY-MM-DD)
    
    // Insert the payment record
    const paymentResult = await db.query(
      'INSERT INTO payments (customer_id, payment_date, payment_amount, status) VALUES (?, ?, ?, ?) RETURNING *',
      [customerId, paymentDate, payment_amount, 'Success']
    );
    
    res.status(201).json({ 
      success: true, 
      message: 'Payment recorded successfully',
      data: paymentResult.rows[0] 
    });
    
  } catch (err) {
    console.error('Error recording payment:', err);
    res.status(500).json({ success: false, error: 'Server error processing payment' });
  }
});

// GET /payments/:account_number: Fetch history for a specific user
router.get('/:account_number', async (req, res) => {
  const { account_number } = req.params;
  
  try {
    const query = `
      SELECT p.* 
      FROM payments p
      JOIN customers c ON p.customer_id = c.id
      WHERE c.account_number = ?
      ORDER BY p.payment_date DESC
    `;
    const result = await db.query(query, [account_number]);
    
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error('Error fetching payment history:', err);
    res.status(500).json({ success: false, error: 'Server error retrieving payment history' });
  }
});

module.exports = router;
