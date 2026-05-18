require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Debug middleware - log all requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Mount recipe routes
app.use('/recipes', recipeRoutes);

// Root route — API overview
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to The Global Kitchen Recipe API',
    version: '1.0.0',
    endpoints: {
      'GET    /recipes':             'Retrieve all recipes (filters: ?category= &difficulty= &maxCookingTime=)',
      'POST   /recipes':             'Create a new recipe',
      'GET    /recipes/:id':         'Get a single recipe by ID',
      'PATCH  /recipes/:id':         'Partially update specific fields of a recipe (e.g. cookingTime)',
      'DELETE /recipes/:id':         'Remove a recipe from the collection',
      'GET    /recipes/search?q=':   'Search recipes by title'
    }
  });
});

// Global error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong on the server'
  });
});

// Start server — PORT loaded from .env
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`API docs:    http://localhost:${PORT}`);
});

module.exports = app;
