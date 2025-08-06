const express = require('express');
const router = express.Router();

// Importa las rutas de cada módulo
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const productRoutes = require('./products.routes');
const orderRoutes = require('./order.routes');
const cartRoutes = require('./cart.routes');

// Asigna los prefijos de ruta a cada grupo
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/carts', cartRoutes);

module.exports = router;
