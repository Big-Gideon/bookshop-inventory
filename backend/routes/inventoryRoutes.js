const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.get('/', inventoryController.getAllStock);
router.get('/:productId', inventoryController.getStock);
router.put('/:productId', inventoryController.updateStock);

module.exports = router;
