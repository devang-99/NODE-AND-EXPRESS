const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// ===== BASIC ROUTES =====

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to Express Routing Example 🚀');
});

// About route
app.get('/about', (req, res) => {
  res.send('This is the About Page');
});

// POST route
app.post('/submit', (req, res) => {
  res.send(`Data received: ${JSON.stringify(req.body)}`);
});

// PUT route
app.put('/update/:id', (req, res) => {
  const { id } = req.params;
  res.send(`Updated item with id: ${id}`);
});

// DELETE route
app.delete('/delete/:id', (req, res) => {
  const { id } = req.params;
  res.send(`Deleted item with id: ${id}`);
});

// ===== PARAMS & QUERY =====

// Route parameters
app.get('/user/:name', (req, res) => {
  res.send(`Hello, ${req.params.name}`);
});

// Query parameters
app.get('/search', (req, res) => {
  const { keyword } = req.query;
  res.send(`You searched for: ${keyword}`);
});

// ===== CUSTOM USERS ROUTE (without separate file) =====
app.get('/users', (req, res) => {
  res.send('All users');
});

app.get('/users/:id', (req, res) => {
  res.send(`User with ID: ${req.params.id}`);
});

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
