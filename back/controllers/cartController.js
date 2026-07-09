const CartItem = require('../models/CartItem');
const Book = require('../models/Book');

// GET /cart
exports.getMyCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const items = await CartItem.findAll({ where: { userId }, include: [{ model: Book, as: 'book' }] });
    res.json(items.map(i => ({ id: i.id, book: i.book, quantity: i.quantity })));
  } catch (error) { res.status(500).json({ error: error.message }); }
};

// POST /cart { bookId, quantity }
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { bookId, quantity } = req.body;
    if (!bookId) return res.status(400).json({ error: 'bookId is required' });
    const book = await Book.findByPk(bookId);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    if (book.stock < (quantity || 1)) return res.status(400).json({ error: 'Not enough stock' });

    const [item, created] = await CartItem.findOrCreate({ where: { userId, bookId }, defaults: { userId, bookId, quantity: quantity || 1 } });
    if (!created) {
      item.quantity = Math.min(book.stock, item.quantity + (quantity || 1));
      await item.save();
    }
    const data = await CartItem.findByPk(item.id, { include: [{ model: Book, as: 'book' }] });
    res.status(created ? 201 : 200).json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

// PUT /cart/:bookId { quantity }
exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const bookId = req.params.bookId;
    const { quantity } = req.body;
    const item = await CartItem.findOne({ where: { userId, bookId } });
    if (!item) return res.status(404).json({ error: 'Cart item not found' });
    const book = await Book.findByPk(bookId);
    if (book.stock < quantity) return res.status(400).json({ error: 'Not enough stock' });
    item.quantity = quantity; await item.save();
    const data = await CartItem.findByPk(item.id, { include: [{ model: Book, as: 'book' }] });
    res.json(data);
  } catch (error) { res.status(400).json({ error: error.message }); }
};

// DELETE /cart/:bookId
exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const bookId = req.params.bookId;
    const item = await CartItem.findOne({ where: { userId, bookId } });
    if (!item) return res.status(404).json({ error: 'Cart item not found' });
    await item.destroy();
    res.json({ message: 'Removed from cart' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

// DELETE /cart (clear)
exports.clearCart = async (req, res) => {
  try { const userId = req.user.id; await CartItem.destroy({ where: { userId } }); res.json({ message: 'Cart cleared' }); }
  catch (error) { res.status(500).json({ error: error.message }); }
};
