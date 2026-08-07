const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Farmer = require('../models/Farmer');

const register = async (req, res) => {
  let { name, email, password, role, language = 'en', district, village, farm_size, water_source, soil_type, experience } = req.body;

  try {
    email = String(email || '').trim().toLowerCase();
    password = String(password || '').trim();

    if (!name || !email || !password || !role) {
      return res.status(400).json({ success: false, message: 'Required fields: name, email, password, role.' });
    }

    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const userId = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      language
    });

    // If farmer, populate farmer details
    if (role === 'Farmer') {
      await Farmer.createOrUpdate(userId, {
        district: district || 'Coimbatore',
        village: village || '',
        farm_size: farm_size || 0,
        water_source: water_source || '',
        soil_type: soil_type || '',
        experience: experience || 0
      });
    }

    // Sign JWT
    const token = jwt.sign(
      { id: userId, email, role },
      process.env.JWT_SECRET || 'tamilnadu_agriculture_platform_secret_key_2026',
      { expiresIn: '24h' }
    );

    return res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      token,
      user: { id: userId, name, email, role, language }
    });
  } catch (err) {
    console.error('Registration error: ', err);
    return res.status(500).json({ success: false, message: 'Server error during registration.' });
  }
};

const login = async (req, res) => {
  let { email, password } = req.body;

  try {
    email = String(email || '').trim().toLowerCase();
    password = String(password || '').trim();

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'tamilnadu_agriculture_platform_secret_key_2026',
      { expiresIn: '24h' }
    );

    return res.json({
      success: true,
      message: 'Login successful.',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        language: user.language
      }
    });
  } catch (err) {
    console.error('Login error: ', err);
    return res.status(500).json({ success: false, message: 'Server error during login.' });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    let farmerDetails = null;
    if (user.role === 'Farmer') {
      farmerDetails = await Farmer.findByUserId(user.id);
    }

    return res.json({
      success: true,
      user,
      farmerDetails
    });
  } catch (err) {
    console.error('Profile fetch error: ', err);
    return res.status(500).json({ success: false, message: 'Server error during profile retrieval.' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, language, farmerDetails } = req.body;
    
    if (language) {
      await User.updateLanguage(req.user.id, language);
    }

    if (req.user.role === 'Farmer' && farmerDetails) {
      await Farmer.createOrUpdate(req.user.id, farmerDetails);
    }

    return res.json({ success: true, message: 'Profile updated successfully.' });
  } catch (err) {
    console.error('Profile update error: ', err);
    return res.status(500).json({ success: false, message: 'Server error updating profile.' });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile
};
