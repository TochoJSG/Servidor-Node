const router = require('express').Router();
const controller = require('../controllers/index'); // Controlador unificado

router.post('/register', controller.authController.createUser);
router.post('/login', controller.authController.loginUser);
 
module.exports = router;


/*const router = require('express').Router();
const authController = require('../controllers/authContoller');
router.post('/register',authController.createUser);
router.post('/login',authController.loginUser);
module.exports = router;*/