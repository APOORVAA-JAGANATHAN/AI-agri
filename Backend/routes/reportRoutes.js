const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { authenticateToken } = require('../middleware/helper');

router.get('/news', reportController.getNews);
router.get('/schemes', reportController.getSchemes);
router.get('/transport', reportController.getTransport);
router.get('/cold-storage', reportController.getColdStorage);
router.get('/banking', reportController.getBanking);

router.post('/chatbot', reportController.handleChatbot);
router.post('/voice', reportController.handleVoice);

router.get('/orders', authenticateToken, reportController.getOrders);
router.post('/orders', authenticateToken, reportController.createOrder);

router.get('/notifications', authenticateToken, reportController.getNotifications);

router.get('/digital-twin', reportController.getDigitalTwin);
router.get('/calendar', reportController.getFarmingCalendar);
router.get('/admin/analytics', authenticateToken, reportController.getAdminAnalytics);

module.exports = router;
