const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');

// CRUD Routes for Recipes

// POST /recipes - Create a new recipe
router.post('/', recipeController.createRecipe);

// GET /recipes - Retrieve all recipes (supports ?category= ?difficulty= ?maxCookingTime= filters)
router.get('/', recipeController.getAllRecipes);

// GET /recipes/search - Search recipes by title (MUST come before /:id)
router.get('/search', recipeController.searchRecipes);

// GET /recipes/:id - Get a single recipe by ID
router.get('/:id', recipeController.getRecipeById);

// PATCH /recipes/:id - Partially update specific fields of a recipe
router.patch('/:id', recipeController.patchRecipe);

// DELETE /recipes/:id - Remove a recipe from the collection
router.delete('/:id', recipeController.deleteRecipe);

module.exports = router;
