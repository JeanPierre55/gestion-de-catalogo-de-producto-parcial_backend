const express = require('express');
const {
  listProducts,
  getProduct,
  createNewProduct,
  editProduct,
  removeProduct,
} = require('../controllers/products.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(authenticateToken);

router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', createNewProduct);
router.put('/:id', editProduct);
router.delete('/:id', removeProduct);

module.exports = router;
