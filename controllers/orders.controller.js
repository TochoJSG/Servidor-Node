const db = require('../models/Order');
const Order = db.Order;
const User = db.User;
const Product = db.Product;

module.exports = {
getAllOrders: async (req, res) => {
  try {
    const orders = await Order.findAll({ include: [User, Product] });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
},

getOrderById: async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, { include: [User, Product] });
    if (!order) return res.status(404).json({ error: 'Orden no encontrada' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
},

createOrder: async (req, res) => {
  try {
    const newOrder = await Order.create(req.body);
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
},
}