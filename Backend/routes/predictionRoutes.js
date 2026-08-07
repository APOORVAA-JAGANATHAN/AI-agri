const express = require('express');
const router = express.Router();
const predictionController = require('../controllers/predictionController');
const { authenticateToken } = require('../middleware/helper');

router.post('/recommend-crops', predictionController.getCropSuggestions);
router.post('/save', authenticateToken, predictionController.savePrediction);

module.exports = router;
