const Disease = require('../models/Disease');

const detectDisease = async (req, res) => {
  const { crop } = req.body;
  
  try {
    // If an image file is uploaded, we would parse it here.
    // Multer will place it in req.file.
    const fileMetadata = req.file ? { filename: req.file.filename, path: req.file.path } : null;

    const result = await Disease.detect(crop || 'default', fileMetadata);
    
    return res.json({
      success: true,
      message: 'Disease analysis complete.',
      result
    });
  } catch (err) {
    console.error('Error during disease detection: ', err);
    return res.status(500).json({ success: false, message: 'Server error during disease detection.' });
  }
};

module.exports = {
  detectDisease
};
