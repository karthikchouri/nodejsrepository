const express = require('express');
const app = express();

// Middleware 1: Log request details
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Middleware 2: Add custom response header
app.use((req, res, next) => {
  res.setHeader('X-Powered-By', 'Karthik Middleware');
  next();
});

// Middleware 3: Parse JSON body
app.use(express.json());

// Middleware 4: Validate request body for /submit
app.use('/submit', (req, res, next) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Name is required and must be a string.' });
  }
  next();
});

// Final route handler
app.post('/submit', (req, res) => {
  res.status(200).json({ message: `Hello, ${req.body.name}!` });
});

app.listen(3000, () => console.log('Server running on port 3000'));