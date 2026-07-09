const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const Order = require('./Order');
const Book = require('./Book');

const OrderItem = sequelize.define('OrderItem', {
  orderId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Orders', key: 'id' } },
  bookId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Books', key: 'id' } },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
});

OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
OrderItem.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
Book.hasMany(OrderItem, { foreignKey: 'bookId', as: 'orderItems' });

module.exports = OrderItem;
