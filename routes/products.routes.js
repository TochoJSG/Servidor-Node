const express = require('express');
const router = express.Router();
const controller = require('../controllers/index');

router.get('/', controller.productController.getAllProducts);
router.post('/', controller.productController.createProduct);
router.get('/:nombre', controller.productController.getProductByName);

module.exports = router;



/*const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/product.controller');
router.post('/', ProductController.createProduct);
router.get('/', ProductController.getAllProducts);
router.get('/:id', ProductController.getProductById);
router.put('/:id', ProductController.updateProduct);
router.delete('/:id', ProductController.deleteProduct);
module.exports = router;
*/
