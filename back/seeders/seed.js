const sequelize = require('../database');
const Category = require('../models/Category');
const Book = require('../models/Book');
const User = require('../models/User');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced');

    const categories = await Promise.all([
      Category.create({ name: 'Fiction', description: 'Novels and stories' }),
      Category.create({ name: 'Science', description: 'Science books' }),
      Category.create({ name: 'Programming', description: 'Coding and development' }),
    ]);

    const books = await Promise.all([
      Book.create({ title: 'The Hobbit', author: 'J.R.R. Tolkien', price: 12.99, isbn: '978-0261102217', stock: 10, categoryId: categories[0].id }),
      Book.create({ title: 'A Brief History of Time', author: 'Stephen Hawking', price: 15.50, isbn: '978-0553380163', stock: 5, categoryId: categories[1].id }),
      Book.create({ title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', price: 25.00, isbn: '978-1593279509', stock: 8, categoryId: categories[2].id }),
    ]);

    const user = await User.create({ username: 'demo', email: 'demo@books.local', password: 'password' });

    console.log('Seeding completed');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();
