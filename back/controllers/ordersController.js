const CartItem = require('../models/CartItem');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Book = require('../models/Book');
const sequelize = require('../database');

// POST /orders - оформить заказ из корзины
exports.placeOrder = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const userId = req.user.id;
    const items = await CartItem.findAll({ where: { userId }, include: [{ model: Book, as: 'book' }], transaction: t });
    if (!items.length) {
      await t.rollback();
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // проверка stock
    for (const it of items) {
      if (it.book.stock < it.quantity) {
        await t.rollback();
        return res.status(400).json({ error: `Not enough stock for ${it.book.title}` });
      }
    }

    const total = items.reduce((s, it) => s + Number(it.book.price) * it.quantity, 0);

    const order = await Order.create({ userId, totalAmount: total, status: 'pending' }, { transaction: t });

    for (const it of items) {
      await OrderItem.create({ orderId: order.id, bookId: it.bookId, quantity: it.quantity, price: it.book.price }, { transaction: t });
      // уменьшить сток
      it.book.stock = it.book.stock - it.quantity;
      await it.book.save({ transaction: t });
    }

    // очистить корзину
    await CartItem.destroy({ where: { userId }, transaction: t });

    await t.commit();

    const created = await Order.findByPk(order.id, { include: [{ model: OrderItem, as: 'items', include: [{ model: Book, as: 'book' }] }] });
    res.status(201).json(created);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
};

// GET /orders - мои заказы
exports.getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.findAll({ where: { userId }, include: [{ model: OrderItem, as: 'items', include: [{ model: Book, as: 'book' }] }] });
    res.json(orders);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

// GET /orders/:id
exports.getOrderById = async (req, res) => {
  try {
    const userId = req.user.id;
    const order = await Order.findOne({ where: { id: req.params.id, userId }, include: [{ model: OrderItem, as: 'items', include: [{ model: Book, as: 'book' }] }] });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (error) { res.status(500).json({ error: error.message }); }
};
