const recipeService = require('../services/recipeService');

class RecipeController {
  // POST /recipes - Create a new recipe
  async createRecipe(req, res) {
    try {
      const recipe = await recipeService.createRecipe(req.body);
      res.status(201).json({
        success: true,
        message: 'Recipe created successfully',
        data: recipe
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /recipes - Retrieve all recipes with optional category/difficulty/maxCookingTime filters
  async getAllRecipes(req, res) {
    try {
      const filters = {
        category: req.query.category,
        difficulty: req.query.difficulty,
        maxCookingTime: req.query.maxCookingTime
      };

      const recipes = await recipeService.getAllRecipes(filters);
      res.status(200).json({
        success: true,
        count: recipes.length,
        data: recipes
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /recipes/:id - Get a single recipe by ID
  async getRecipeById(req, res) {
    try {
      const recipe = await recipeService.getRecipeById(req.params.id);
      res.status(200).json({
        success: true,
        data: recipe
      });
    } catch (error) {
      const status = error.message === 'Recipe not found' ? 404 : 400;
      res.status(status).json({
        success: false,
        message: error.message
      });
    }
  }

  // PATCH /recipes/:id - Partially update specific fields of a recipe
  async patchRecipe(req, res) {
    try {
      // Reject empty request bodies
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No fields provided for update'
        });
      }

      const recipe = await recipeService.patchRecipe(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Recipe updated successfully',
        data: recipe
      });
    } catch (error) {
      const status = error.message === 'Recipe not found' ? 404 : 400;
      res.status(status).json({
        success: false,
        message: error.message
      });
    }
  }

  // DELETE /recipes/:id - Remove a recipe from the collection
  async deleteRecipe(req, res) {
    try {
      await recipeService.deleteRecipe(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Recipe deleted successfully'
      });
    } catch (error) {
      const status = error.message === 'Recipe not found' ? 404 : 400;
      res.status(status).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /recipes/search?q=:term - Search recipes by title
  async searchRecipes(req, res) {
    try {
      const searchTerm = req.query.q;
      if (!searchTerm) {
        return res.status(400).json({
          success: false,
          message: 'Search query parameter "q" is required'
        });
      }

      const recipes = await recipeService.searchRecipes(searchTerm);
      res.status(200).json({
        success: true,
        count: recipes.length,
        data: recipes
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new RecipeController();
