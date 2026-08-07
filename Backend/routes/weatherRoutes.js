const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

router.get('/district/:name', weatherController.getWeatherByDistrict);
router.get('/', weatherController.getAllWeather);

module.exports = router;
