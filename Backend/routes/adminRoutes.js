const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, authorizeRoles } = require('../middleware/helper');

router.use(authenticateToken);
router.use(authorizeRoles('Admin'));

// 1. Dashboard Overview Stats
router.get('/dashboard', adminController.getDashboardOverview);

// 2. User Management
router.get('/users', adminController.getUsers);
router.put('/users/:id', adminController.updateUser);
router.put('/users/:id/status', adminController.toggleUserStatus);
router.delete('/users/:id', adminController.deleteUser);

// 3. Farmer Management
router.get('/farmers', adminController.getFarmers);

// 4. Officer Management
router.get('/officers', adminController.getOfficers);
router.post('/officers', adminController.createOfficer);
router.put('/officers/:id/verify', adminController.verifyOfficer);

// 5. AI Activity Logs
router.get('/ai-requests', adminController.getAiRequests);

// 6. Sales Management
router.get('/sales', adminController.getSales);
router.post('/sales', adminController.createTransaction);

// 7. Crop Management
router.get('/crops', adminController.getCrops);
router.post('/crops', adminController.createCrop);
router.delete('/crops/:id', adminController.deleteCrop);

// 8. Mandi Prices
router.get('/prices', adminController.getMarketPrices);
router.post('/prices', adminController.createMarketPrice);

module.exports = router;
