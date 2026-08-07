const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fertilizerController = require('../controllers/fertilizerController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.post('/recommend', upload.single('soilReport'), fertilizerController.recommendFertilizer);

module.exports = router;
