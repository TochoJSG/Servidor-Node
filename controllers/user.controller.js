const db = require('../models');
const Cliente = db.Cliente;
const sequelize = db.sequelize;

/*
Crear Sp que busque por correo get + param
Crear Sp que cree usuario post + params
Crear Sp que edite usuario put + params
*/

module.exports = {
getAllUsers: async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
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

createUser: async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
},
};