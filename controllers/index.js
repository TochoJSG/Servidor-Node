const authController = require('./auth.controller');
const userController = require('./user.controller');
const productController = require('./products.controller');
const orderController = require('./orders.controller');
const cartController = require('./cart.controller');

module.exports = {
  authController,
  userController,
  productController,
  orderController,
  cartController
};
