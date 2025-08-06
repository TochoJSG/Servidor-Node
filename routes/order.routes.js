const express = require('express');
const router = express.Router();
const controller = require('../controllers/index'); // Controlador unificado

router.put('/', controller.orderController.createOrder);
router.get('/', controller.orderController.getAllOrders);
router.get('/:id', controller.orderController.getOrderById);

module.exports = router;



/*const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/order.controller');
router.post('/', OrderController.createOrder);
router.get('/', OrderController.getAllOrders);
router.get('/:id', OrderController.getOrderById);
router.put('/:id', OrderController.updateOrder);
router.delete('/:id', OrderController.deleteOrder);
module.exports = router;*/


/*const router = require('express').Router();
const ordersControllers = require('../controllers/ordersControllers');

router.get('/:id', ordersControllers.getUserOrders );

module.exports = router;*/