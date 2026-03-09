const express = require('express');
const cors = require('cors');
require('dotenv').config();

const customersRouter = require('./routes/customers');
const paymentsRouter = require('./routes/payments');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/customers', customersRouter);
app.use('/payments', paymentsRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
