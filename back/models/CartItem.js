const { DataTypes } = require('sequelize');
const sequelize = require('../database');
const User = require('./User');
const Book = require('./Book');

const CartItem = sequelize.define('CartItem', {
  userId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Users', key: 'id' } },
  bookId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Books', key: 'id' } },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
}, {
  indexes: [{ unique: true, fields: ['userId', 'bookId'] }],
});

CartItem.belongsTo(User, { foreignKey: 'userId', as: 'user' });
CartItem.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });
User.hasMany(CartItem, { foreignKey: 'userId', as: 'cartItems' });
Book.hasMany(CartItem, { foreignKey: 'bookId', as: 'cartItems' });

module.exports = CartItem;
