const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const diseaseController = require('../controllers/diseaseController');

// Multer upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.post('/detect', upload.single('image'), diseaseController.detectDisease);

module.exports = router;
