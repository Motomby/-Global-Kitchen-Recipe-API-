const Recipe = require('../models/Recipe');

class RecipeService {
  // Create a new recipe
  async createRecipe(recipeData) {
    // Validate cooking time is positive
    if (recipeData.cookingTime <= 0) {
      throw new Error('Cooking time must be a positive number');
    }

    // Validate servings is at least 1
    if (recipeData.servings < 1) {
      throw new Error('Servings must be at least 1');
    }

    // Validate ingredients array is not empty
    if (!recipeData.ingredients || recipeData.ingredients.length === 0) {
      throw new Error('At least one ingredient is required');
    }

    // Validate instructions array is not empty
    if (!recipeData.instructions || recipeData.instructions.length === 0) {
      throw new Error('At least one instruction step is required');
    }

    // Validate difficulty level
    const validDifficulties = ['Easy', 'Medium', 'Hard'];
    if (recipeData.difficulty && !validDifficulties.includes(recipeData.difficulty)) {
      throw new Error('Difficulty must be Easy, Medium, or Hard');
    }

    const recipe = await Recipe.create(recipeData);
    return recipe;
  }

  // Get all recipes with optional category / difficulty / maxCookingTime filters
  async getAllRecipes(filters = {}) {
    const query = {};

    // Match filter: category (exact, case-insensitive regex)
    if (filters.category) {
      query.category = { $regex: new RegExp(`^${filters.category}$`, 'i') };
    }

    // Match filter: difficulty
    if (filters.difficulty) {
      query.difficulty = filters.difficulty;
    }

    // Match filter: maximum cooking time
    if (filters.maxCookingTime) {
      query.cookingTime = { $lte: Number(filters.maxCookingTime) };
    }

    const recipes = await Recipe.find(query).sort({ createdAt: -1 });
    return recipes;
  }

  // Get a single recipe by ID
  async getRecipeById(id) {
    const recipe = await Recipe.findById(id);
    if (!recipe) {
      throw new Error('Recipe not found');
    }
    return recipe;
  }

  // PATCH - partially update only the supplied fields
  async patchRecipe(id, updateData) {
    // Guard: prevent overwriting immutable fields
    const immutable = ['_id', 'createdAt'];
    immutable.forEach(field => delete updateData[field]);

    // Validate cooking time if provided
    if (updateData.cookingTime !== undefined && updateData.cookingTime <= 0) {
      throw new Error('Cooking time must be a positive number');
    }

    // Validate servings if provided
    if (updateData.servings !== undefined && updateData.servings < 1) {
      throw new Error('Servings must be at least 1');
    }

    // Validate difficulty if provided
    if (updateData.difficulty) {
      const validDifficulties = ['Easy', 'Medium', 'Hard'];
      if (!validDifficulties.includes(updateData.difficulty)) {
        throw new Error('Difficulty must be Easy, Medium, or Hard');
      }
    }

    // Stamp updatedAt (pre-save hook does not fire on findByIdAndUpdate)
    updateData.updatedAt = new Date();

    // $set ensures only provided fields are written — other fields remain untouched
    const recipe = await Recipe.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!recipe) {
      throw new Error('Recipe not found');
    }

    return recipe;
  }

  // Delete a recipe by ID
  async deleteRecipe(id) {
    const recipe = await Recipe.findByIdAndDelete(id);
    if (!recipe) {
      throw new Error('Recipe not found');
    }
    return recipe;
  }

  // Search recipes by title (case-insensitive)
  async searchRecipes(searchTerm) {
    const recipes = await Recipe.find({
      title: { $regex: searchTerm, $options: 'i' }
    }).sort({ createdAt: -1 });
    return recipes;
  }
}

module.exports = new RecipeService();
