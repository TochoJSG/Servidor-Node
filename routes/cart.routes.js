const express = require('express');
const router = express.Router();
const controller = require('../controllers/index'); // Controlador unificado

//router.get('/', controller.cartController.getAllCarts);
router.get('/:id', controller.cartController.getCartById);
router.post('/', controller.cartController.createCart);
router.post('/', controller.cartController.addItemToCart);
router.post('/', controller.cartController.decrementCartItem);
router.get('/:userId', controller.cartController.getCartByUserId);
router.put('/:id', controller.cartController.updateCart);
router.delete('/', controller.cartController.deleteCart);

module.exports = router;


/*const router = require('express').Router();
const cartController = require('../controllers/cartController');
router.get('/find/:id', cartController.getCart);
router.post('/', cartController.addCart);
router.post('/quantity', cartController.decrementCartItem);
router.delete('/:cartItemId', cartController.deleteCartItem);

module.exports = router;*/