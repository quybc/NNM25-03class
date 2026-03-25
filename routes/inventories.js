const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

///api/v1/inventories
router.get('/', inventoryController.getAll.bind(inventoryController));
router.get('/:id', inventoryController.getById.bind(inventoryController));

router.post('/add-stock', inventoryController.addStock.bind(inventoryController));
router.post('/remove-stock', inventoryController.removeStock.bind(inventoryController));
router.post('/reserve', inventoryController.reserve.bind(inventoryController));
router.post('/sold', inventoryController.sold.bind(inventoryController));

module.exports = router;
