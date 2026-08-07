const express = require('express');
const router = express.Router();
const farmerController = require('../controllers/farmerController');
const { authenticateToken } = require('../middleware/helper');

router.get('/history', authenticateToken, farmerController.getHistory);

module.exports = router;
