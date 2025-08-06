/* Adaptación de controladores a Sequelize y tus modelos MySQL
const db = require('../models');
const { Cliente, Producto, Carrito, CarritoItem, Venta, DetalleVenta } = db;
const CryptoJs = require('crypto-js');
const jwt = require('jsonwebtoken');

module.exports = {
  // Crear usuario
  createUser: async (req, res) => {
    try {
      const password = CryptoJs.AES.encrypt(req.body.password, process.env.SICHER).toString();

      await Cliente.create({
        nombre: req.body.userName,
        mail: req.body.email,
        password: password,
        direccion: req.body.location,
        telefono: req.body.phone || '0000000000',
        activo: true,
      });

      res.status(200).json({ message: 'Usuario creado correctamente' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  createUser2: async (req, res) => {
    try {
      const newUser = await User.create(req.body);
      res.status(201).json(newUser);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // Login
  loginUser: async (req, res) => {
    try {
      const user = await Cliente.findOne({ where: { mail: req.body.email } });
      if (!user) return res.status(401).json('Credenciales incorrectas');

      const decrypted = CryptoJs.AES.decrypt(user.password, process.env.SICHER);
      const decryptedPass = decrypted.toString(CryptoJs.enc.Utf8);

      if (decryptedPass !== req.body.password) return res.status(401).json('Contraseña incorrecta');

      const token = jwt.sign({ id: user.idCliente }, process.env.JWT_SEC, { expiresIn: '3d' });
      const { password, ...userData } = user.toJSON();

      res.status(200).json({ ...userData, token });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Obtener usuario por ID
  getUser: async (req, res) => {
    try {
      const user = await Cliente.findByPk(req.params.id);
      if (!user) return res.status(404).json('Usuario no encontrado');

      const { password, ...userData } = user.toJSON();
      res.status(200).json(userData);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getUserById: async (req, res) => {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getAllUsers: async (req, res) => {
    try {
      const users = await User.findAll();
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Eliminar usuario
  deleteUser: async (req, res) => {
    try {
      await Cliente.destroy({ where: { idCliente: req.params.id } });
      res.status(200).json('Usuario eliminado');
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Crear producto
  createProduct: async (req, res) => {
    try {
      await Producto.create(req.body);
      res.status(200).json('Producto creado correctamente');
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Obtener todos los productos
  getAllProducts: async (req, res) => {
    try {
      const productos = await Producto.findAll({ order: [['idProducto', 'DESC']] });
      res.status(200).json(productos);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Obtener producto por ID
  getProduct: async (req, res) => {
    try {
      const producto = await Producto.findByPk(req.params.id);
      res.status(200).json(producto);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  getProductById: async (req, res) => {
    try {
      const product = await Product.findByPk(req.params.id);
      if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Agregar producto al carrito
  addCart: async (req, res) => {
    const { userId, cartItem, quantity } = req.body;
    try {
      let cart = await Carrito.findOne({ where: { clienteId: userId } });

      if (!cart) {
        cart = await Carrito.create({ clienteId: userId });
      }

      const [item, created] = await CarritoItem.findOrCreate({
        where: { carritoId: cart.idCarrito, productoId: cartItem },
        defaults: { cantidad: quantity || 1 },
      });

      if (!created) {
        item.cantidad += quantity || 1;
        await item.save();
      }

      res.status(200).json('Producto agregado correctamente');
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Obtener carrito de usuario
  getCart: async (req, res) => {
    try {
      const cart = await Carrito.findOne({
        where: { clienteId: req.params.id },
        include: {
          model: CarritoItem,
          include: { model: Producto, attributes: ['idProducto', 'nombre', 'precio'] },
        },
      });

      res.status(200).json(cart);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Eliminar item del carrito
  deleteCartItem: async (req, res) => {
    try {
      await CarritoItem.destroy({ where: { idItem: req.params.cartItem } });
      res.status(200).json('Item eliminado del carrito');
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Disminuir cantidad en carrito
  decrementCartItem: async (req, res) => {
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
  },

  // Obtener ordenes de usuario
  getUserOrders: async (req, res) => {
    try {
      const ordenes = await Venta.findAll({
        where: { clienteId: req.params.id },
        include: [{
          model: DetalleVenta,
          include: [{ model: Producto, attributes: ['nombre', 'precio'] }],
        }],
      });

      res.status(200).json(ordenes);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};*/
