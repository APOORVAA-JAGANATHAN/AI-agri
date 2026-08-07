const express = require('express');
const router = express.Router();
const marketController = require('../controllers/marketController');

router.get('/', marketController.getMarkets);
router.get('/prices', marketController.getMarketPrices);
router.get('/summary', marketController.getDistrictSummary);

module.exports = router;
