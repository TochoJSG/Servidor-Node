const express = require('express');
const router = express.Router();
const controller = require('../controllers/index'); // Controlador unificado

router.post('/', controller.authController.createUser);
router.get('/', controller.authController.loginUser);
router.put('/', controller.authController.editUser); 

module.exports = router;


/*const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');
router.post('/', UserController.createUser);
router.get('/', UserController.getAllUsers);
router.get('/:id', UserController.getUserById);
router.put('/:id', UserController.updateUser);
router.delete('/:id', UserController.deleteUser);
module.exports = router;*/