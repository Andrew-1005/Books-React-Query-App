require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { Sequelize } = require('sequelize');

const storage = process.env.DATABASE_STORAGE || './database.sqlite';
const storagePath = path.isAbsolute(storage)
  ? storage
  : path.resolve(process.cwd(), storage);

fs.mkdirSync(path.dirname(storagePath), { recursive: true });

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: storagePath,
  logging: false,
});

module.exports = sequelize;
