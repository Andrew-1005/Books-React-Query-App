const Book = require('../models/Book');
const Category = require('../models/Category');

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.findAll({ include: [{ model: Category, as: 'category' }] });
    res.json(books);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getBookById = async (req, res) => {
  try { const book = await Book.findByPk(req.params.id, { include: [{ model: Category, as: 'category' }] }); if (!book) return res.status(404).json({ error: 'Book not found' }); res.json(book); }
  catch (error) { res.status(500).json({ error: error.message }); }
};

exports.createBook = async (req, res) => {
  try {
    const { title, author, price, isbn, stock, image, categoryId } = req.body;
    if (!title || !author || price === undefined || !categoryId) return res.status(400).json({ error: 'title, author, price, categoryId are required' });
    const book = await Book.create({ title, author, price, isbn, stock: stock || 0, image, categoryId });
    const created = await Book.findByPk(book.id, { include: [{ model: Category, as: 'category' }] });
    res.status(201).json(created);
  } catch (error) { res.status(400).json({ error: error.message }); }
};

exports.updateBook = async (req, res) => {
  try { const book = await Book.findByPk(req.params.id); if (!book) return res.status(404).json({ error: 'Book not found' }); await book.update(req.body); const updated = await Book.findByPk(book.id, { include: [{ model: Category, as: 'category' }] }); res.json(updated); }
  catch (error) { res.status(400).json({ error: error.message }); }
};

exports.deleteBook = async (req, res) => {
  try { const book = await Book.findByPk(req.params.id); if (!book) return res.status(404).json({ error: 'Book not found' }); await book.destroy(); res.json({ message: 'Book deleted successfully' }); }
  catch (error) { res.status(500).json({ error: error.message }); }
};
