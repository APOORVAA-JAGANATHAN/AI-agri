const express = require('express');
const router = express.Router();
const exportController = require('../controllers/exportController');
const { authenticateToken } = require('../middleware/helper');

router.post('/orders', authenticateToken, exportController.createExportOrder);
router.get('/tracking/:trackingId', exportController.getExportTracking);
router.get('/orders', authenticateToken, exportController.getAllExportOrders);

module.exports = router;
