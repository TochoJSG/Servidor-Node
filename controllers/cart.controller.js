const db = require('../models/Cart');
const Cart = db.Cart;
const CartItem = db.CartItem;
const Product = db.Product;

//module.export = {
exports.getAllCarts = async (req, res) => {
  try {
    const carts = await Cart.findAll({ include: { model: CartItem, include: Product } });
    res.json(carts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCartById = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id, { include: { model: CartItem, include: Product } });
    if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createCart = async (req, res) => {
  try {
    const newCart = await Cart.create(req.body);
    res.status(201).json(newCart);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.addItemToCart = async (req, res) => {
  try { 
    const { cartId, productId, quantity } = req.body;
    const cartItem = await CartItem.create({ cartId, productId, quantity });
    res.status(201).json(cartItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getCartByUserId= async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({
      where: { userId },
      include: {
        model: CartItem,
        include: [Product]
      }
    });

    if (!cart) return res.status(404).json({ message: 'Carrito no encontrado' });

    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el carrito', details: error.message });
  }
};

exports.updateCart = async (req, res) => {
  try {
    const { id } = req.params; // ID del carrito
    const { items } = req.body;

    const cart = await Cart.findByPk(id);
    if (!cart) return res.status(404).json({ message: 'Carrito no encontrado' });

    // Eliminar ítems existentes
    await CartItem.destroy({ where: { cartId: id } });

    // Insertar nuevos ítems
    for (const item of items) {
      await CartItem.create({
        cartId: id,
        productId: item.productId,
        quantity: item.quantity
      });
    }

    res.json({ message: 'Carrito actualizado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el carrito', details: error.message });
  }
};

exports.decrementCartItem = async (req, res) => {
  const { userId, cartItem } = req.body;
  try {
    const cart = await Carrito.findOne({ where: { clienteId: userId } });
    if (!cart) return res.status(404).json('Carrito no encontrado');

    const item = await CarritoItem.findOne({
      where: {
        carritoId: cart.idCarrito,
        productoId: cartItem,
      },
    });

    if (!item) return res.status(404).json('Producto no encontrado en el carrito');

    if (item.cantidad <= 1) {
      await item.destroy();
    } else {
      item.cantidad -= 1;
      await item.save();
    }

    res.status(200).json('Carrito actualizado');
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCart = async (req, res) => {
  try {
    const { id } = req.params;

    const cart = await Cart.findByPk(id);
    if (!cart) return res.status(404).json({ message: 'Carrito no encontrado' });

    // Eliminar ítems primero por integridad
    await CartItem.destroy({ where: { cartId: id } });
    await cart.destroy();

    res.json({ message: 'Carrito eliminado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el carrito', details: error.message });
  }
};
