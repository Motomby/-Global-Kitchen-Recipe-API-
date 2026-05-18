
# -Global-Kitchen-Recipe-API-

# The Global Kitchen Recipe API

A RESTful API for managing recipes using Node.js, Express, and MongoDB with a 3-Tier Architecture.

## Project Structure

This project follows a layered architecture to separate concerns:

```
global-kitchen-recipe-api/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   └── recipeController.js  # Request/response handling
├── models/
│   └── Recipe.js            # MongoDB schema definition
├── routes/
│   └── recipeRoutes.js      # API endpoint definitions
├── services/
│   └── recipeService.js     # Business logic layer
├── .env                     # Environment variables
├── package.json             # Project dependencies
├── server.js                # Main application entry point
└── README.md                # Project documentation
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- MongoDB Compass (for viewing data locally)

## Installation

1. Clone or navigate to the project directory:
```bash
cd "c:/Users/Ekema/Documents/school/java ca"
```

2. Install dependencies:
```bash
npm install
```

3. Set up MongoDB locally:
   - Install MongoDB on your laptop
   - Start MongoDB service
   - Open MongoDB Compass to verify connection

4. Configure environment variables:
   - The `.env` file is already configured for local MongoDB:
   ```
   MONGODB_URI=mongodb://localhost:27017/global-kitchen
   PORT=3000
   ```

## Running the Application

Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Recipe Management

- **GET    /recipes**             - Retrieve all recipes (supports category, difficulty, maxCookingTime filters)
- **POST   /recipes**             - Create a new recipe
- **GET    /recipes/:id**         - Get a single recipe by ID
- **PATCH  /recipes/:id**         - Partially update specific fields of a recipe (e.g. cookingTime)
- **DELETE /recipes/:id**         - Remove a recipe from the collection
- **GET    /recipes/search?q=**   - Search recipes by title

### Query Parameters

For `GET /recipes`:
- `category` - Filter by recipe category (case-insensitive match filter)
- `difficulty` - Filter by difficulty level (Easy, Medium, Hard)
- `maxCookingTime` - Filter recipes with cooking time less than or equal to value

## Recipe Schema

Each recipe document includes:

```json
{
  "title": "String (required, max 100 chars)",
  "description": "String (required, max 500 chars)",
  "ingredients": ["String array (required)"],
  "instructions": ["String array (required)"],
  "cookingTime": "Number (required, positive)",
  "servings": "Number (required, min 1)",
  "category": "String (required)",
  "difficulty": "String (Easy/Medium/Hard, default: Medium)",
  "createdAt": "Date (auto-generated)",
  "updatedAt": "Date (auto-generated)"
}
```

## Example Usage

### Create a Recipe
```bash
curl -X POST http://localhost:3000/recipes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Spaghetti Carbonara",
    "description": "Classic Italian pasta dish",
    "ingredients": ["pasta", "eggs", "bacon", "parmesan"],
    "instructions": ["Boil pasta", "Fry bacon", "Mix eggs and cheese", "Combine all"],
    "cookingTime": 30,
    "servings": 4,
    "category": "Italian",
    "difficulty": "Medium"
  }'
```

### Get All Recipes
```bash
curl http://localhost:3000/recipes
```

### Get Recipes by Category
```bash
curl http://localhost:3000/recipes?category=Italian
```

### Search Recipes
```bash
curl http://localhost:3000/recipes/search?q=pasta
```

### Partially Update a Recipe
```bash
curl -X PATCH http://localhost:3000/recipes/:id \
  -H "Content-Type: application/json" \
  -d '{
    "cookingTime": 35,
    "difficulty": "Easy"
  }'
```

### Delete a Recipe
```bash
curl -X DELETE http://localhost:3000/recipes/:id
```

## MongoDB Compass Integration

1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Select the `global-kitchen` database
4. View the `recipes` collection to see your recipe data

## Architecture Layers

- **Routes Layer**: Defines API endpoints and maps them to controllers
- **Controllers Layer**: Handles HTTP requests and responses
- **Services Layer**: Contains business logic (validation, data processing)
- **Models Layer**: Defines MongoDB schema and data structure

## Business Logic Validation

The service layer includes validation for:
- Cooking time must be a positive number
- Servings must be at least 1
- At least one ingredient is required
- At least one instruction step is required
- Difficulty must be Easy, Medium, or Hard

## Technologies Used

- Node.js
- Express.js
- MongoDB (with Mongoose ODM)
- dotenv (environment variables)

## License

ISC
 8ff1b10 (Initial commit: Global Kitchen Recipe API with CRUD operations)
