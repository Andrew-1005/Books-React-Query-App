const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./database');

const authController = require('./controllers/authController');
const categoriesController = require('./controllers/categoriesController');
const booksController = require('./controllers/booksController');
const cartController = require('./controllers/cartController');
const ordersController = require('./controllers/ordersController');

const auth = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3006;

app.use(cors({ origin: '*', methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Books Store API',
    endpoints: {
      auth: { register: 'POST /auth/register', login: 'POST /auth/login', refresh: 'POST /auth/refresh', logout: 'POST /auth/logout (auth)' },
      categories: 'GET /categories, GET /categories/:id, POST /categories (auth), PUT /categories/:id (auth), DELETE /categories/:id (auth)',
      books: 'GET /books, GET /books/:id, POST /books (auth), PUT /books/:id (auth), DELETE /books/:id (auth)',
      cart: 'GET /cart (auth), POST /cart (auth), PUT /cart/:bookId (auth), DELETE /cart/:bookId (auth), DELETE /cart (auth)',
      orders: 'POST /orders (auth), GET /orders (auth), GET /orders/:id (auth)'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'books-store-api' });
});

// Auth
app.post('/auth/register', authController.register);
app.post('/auth/login', authController.login);
app.post('/auth/refresh', authController.refresh);
app.post('/auth/logout', auth, authController.logout);

// Categories
app.get('/categories', categoriesController.getAllCategories);
app.get('/categories/:id', categoriesController.getCategoryById);
app.post('/categories', auth, categoriesController.createCategory);
app.put('/categories/:id', auth, categoriesController.updateCategory);
app.delete('/categories/:id', auth, categoriesController.deleteCategory);

// Books
app.get('/books', booksController.getAllBooks);
app.get('/books/:id', booksController.getBookById);
app.post('/books', auth, booksController.createBook);
app.put('/books/:id', auth, booksController.updateBook);
app.delete('/books/:id', auth, booksController.deleteBook);

// Cart
app.get('/cart', auth, cartController.getMyCart);
app.post('/cart', auth, cartController.addToCart);
app.put('/cart/:bookId', auth, cartController.updateCartItem);
app.delete('/cart/:bookId', auth, cartController.removeFromCart);
app.delete('/cart', auth, cartController.clearCart);

// Orders
app.post('/orders', auth, ordersController.placeOrder);
app.get('/orders', auth, ordersController.getMyOrders);
app.get('/orders/:id', auth, ordersController.getOrderById);

async function startServer() {
  try {
    await sequelize.sync();
    console.log('Database synchronized');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Books Store API is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start Books Store API:', error);
    process.exit(1);
  }
}

startServer();
