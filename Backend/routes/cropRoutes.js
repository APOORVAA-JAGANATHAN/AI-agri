const express = require('express');
const router = express.Router();
const cropController = require('../controllers/cropController');

router.get('/', cropController.getCrops);
router.get('/suggestions', cropController.getSuggestions);
router.get('/exports', cropController.getExports);
router.get('/imports', cropController.getImports);
router.get('/seasons', cropController.getSeasons);
router.get('/:id', cropController.getCropById);

module.exports = router;
