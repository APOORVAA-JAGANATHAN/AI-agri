const db = require('../config/db');
const bcrypt = require('bcryptjs');

// 1. Dashboard Overview Stats
const getDashboardOverview = async (req, res) => {
  try {
    const farmersCountRes = await db.query("SELECT COUNT(*) as count FROM users WHERE role = 'Farmer'");
    const totalUsersRes = await db.query("SELECT COUNT(*) as count FROM users");
    const aiCountRes = await db.query("SELECT COUNT(*) as count FROM ai_requests");
    const salesRes = await db.query("SELECT SUM(amount) as totalSales FROM transactions");

    const registeredFarmers = farmersCountRes[0] ? Number(farmersCountRes[0].count || 0) : 0;
    const totalUsers = totalUsersRes[0] ? Number(totalUsersRes[0].count || 0) : 0;
    const aiCalculations = aiCountRes[0] ? Number(aiCountRes[0].count || 0) : 0;
    const grossSalesValue = salesRes[0] ? Number(salesRes[0].totalSales || 0) : 0;

    return res.json({
      success: true,
      stats: {
        registeredFarmers,
        totalUsers,
        aiCalculations,
        grossSalesValue
      }
    });
  } catch (err) {
    console.error('Error fetching admin dashboard overview:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving dashboard overview.' });
  }
};

// 2. User Management
const getUsers = async (req, res) => {
  try {
    const { role, search } = req.query;
    let sql = "SELECT id, name, email, role, language, created_at, status FROM users WHERE 1=1";
    const params = [];

    if (role && role !== 'All') {
      sql += " AND role = ?";
      params.push(role);
    }

    if (search) {
      sql += " AND (name LIKE ? OR email LIKE ?)";
      params.push(`%${search}%`, `%${search}%`);
    }

    const users = await db.query(sql, params);
    return res.json({ success: true, users });
  } catch (err) {
    console.error('Error fetching users:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving users.' });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role, status } = req.body;

    await db.query("UPDATE users SET name = ?, email = ?, role = ?, status = ? WHERE id = ?", [name, email, role, status, id]);
    return res.json({ success: true, message: 'User details updated successfully.' });
  } catch (err) {
    console.error('Error updating user:', err);
    return res.status(500).json({ success: false, message: 'Server error updating user.' });
  }
};

const toggleUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await db.query("UPDATE users SET status = ? WHERE id = ?", [status, id]);
    return res.json({ success: true, message: `User status changed to ${status}.` });
  } catch (err) {
    console.error('Error toggling user status:', err);
    return res.status(500).json({ success: false, message: 'Server error updating status.' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM users WHERE id = ?", [id]);
    return res.json({ success: true, message: 'User removed from platform.' });
  } catch (err) {
    console.error('Error deleting user:', err);
    return res.status(500).json({ success: false, message: 'Server error deleting user.' });
  }
};

// 3. Farmer Management
const getFarmers = async (req, res) => {
  try {
    const sql = `
      SELECT u.id as user_id, u.name, u.email, u.created_at, u.status,
             f.id as farmer_id, f.district, f.village, f.farm_size, f.soil_type, f.water_source, f.current_crop, f.experience
      FROM users u
      LEFT JOIN farmers f ON f.user_id = u.id
      WHERE u.role = 'Farmer'
    `;
    const farmers = await db.query(sql);
    return res.json({ success: true, farmers });
  } catch (err) {
    console.error('Error fetching farmers:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving farmers.' });
  }
};

// 4. Officer Management
const getOfficers = async (req, res) => {
  try {
    const sql = "SELECT id, name, email, role, department, verification_status, created_at, status FROM users WHERE role IN ('Government Officer', 'Officer', 'Agriculture Officer', 'Extension Officer')";
    const officers = await db.query(sql);
    return res.json({ success: true, officers });
  } catch (err) {
    console.error('Error fetching officers:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving officers.' });
  }
};

const createOfficer = async (req, res) => {
  try {
    const { name, email, password, department, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    const existing = await db.query("SELECT * FROM users WHERE LOWER(email) = ?", [email.toLowerCase().trim()]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'Email address already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await db.query(
      "INSERT INTO users (name, email, password, role, department, verification_status, status) VALUES (?, ?, ?, ?, ?, 'Verified', 'Active')",
      [name, email.toLowerCase().trim(), hashedPassword, role || 'Government Officer', department || 'Agriculture Extension Wing']
    );

    return res.status(201).json({ success: true, message: 'Officer account created and verified.' });
  } catch (err) {
    console.error('Error creating officer:', err);
    return res.status(500).json({ success: false, message: 'Server error creating officer account.' });
  }
};

const verifyOfficer = async (req, res) => {
  try {
    const { id } = req.params;
    const { verification_status } = req.body;

    await db.query("UPDATE users SET verification_status = ? WHERE id = ?", [verification_status || 'Verified', id]);
    return res.json({ success: true, message: 'Officer verification status updated.' });
  } catch (err) {
    console.error('Error verifying officer:', err);
    return res.status(500).json({ success: false, message: 'Server error verifying officer.' });
  }
};

// 5. AI Activity Logs
const getAiRequests = async (req, res) => {
  try {
    const { type } = req.query;
    let sql = "SELECT * FROM ai_requests WHERE 1=1";
    const params = [];

    if (type && type !== 'All') {
      sql += " AND type = ?";
      params.push(type);
    }
    sql += " ORDER BY id DESC";

    const aiRequests = await db.query(sql, params);
    return res.json({ success: true, aiRequests });
  } catch (err) {
    console.error('Error fetching AI requests:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving AI request logs.' });
  }
};

// 6. Sales Management
const getSales = async (req, res) => {
  try {
    const { farmerName, buyerName, cropCategory, startDate, endDate } = req.query;
    let sql = "SELECT * FROM transactions WHERE 1=1";
    const params = [];

    if (farmerName) {
      sql += " AND farmer_name LIKE ?";
      params.push(`%${farmerName}%`);
    }
    if (buyerName) {
      sql += " AND buyer_name LIKE ?";
      params.push(`%${buyerName}%`);
    }
    if (cropCategory && cropCategory !== 'All') {
      sql += " AND crop_category = ?";
      params.push(cropCategory);
    }
    sql += " ORDER BY id DESC";

    const transactions = await db.query(sql, params);
    const totalRevenue = transactions.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

    return res.json({
      success: true,
      transactions,
      totalRevenue
    });
  } catch (err) {
    console.error('Error fetching sales transactions:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving sales transactions.' });
  }
};

const createTransaction = async (req, res) => {
  try {
    const { farmer_name, buyer_name, product_name, quantity, price_per_unit, amount, crop_category, payment_status } = req.body;
    
    await db.query(
      "INSERT INTO transactions (farmer_name, buyer_name, product_name, quantity, price_per_unit, amount, crop_category, payment_status, transaction_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())",
      [farmer_name, buyer_name, product_name, quantity, price_per_unit, amount, crop_category || 'Vegetables', payment_status || 'Completed']
    );

    return res.status(201).json({ success: true, message: 'Sales transaction logged successfully.' });
  } catch (err) {
    console.error('Error creating sales transaction:', err);
    return res.status(500).json({ success: false, message: 'Server error logging transaction.' });
  }
};

// 7. Crop Management
const getCrops = async (req, res) => {
  try {
    const crops = await db.query("SELECT * FROM crops ORDER BY id DESC");
    return res.json({ success: true, crops });
  } catch (err) {
    console.error('Error fetching crops:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving crops.' });
  }
};

const createCrop = async (req, res) => {
  try {
    const { name, season, water_requirement, soil_requirement, duration, investment_per_acre, expected_yield, expected_profit, category } = req.body;
    
    await db.query(
      "INSERT INTO crops (name, season, water_requirement, soil_requirement, duration, investment_per_acre, expected_yield, expected_profit, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [name, season || 'Kharif', water_requirement || 'Medium', soil_requirement || 'Loamy', duration || 120, investment_per_acre || 20000, expected_yield || 2.5, expected_profit || 45000, category || 'Cereals']
    );

    return res.status(201).json({ success: true, message: 'New crop entry added to platform catalog.' });
  } catch (err) {
    console.error('Error adding crop:', err);
    return res.status(500).json({ success: false, message: 'Server error adding crop.' });
  }
};

const deleteCrop = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM crops WHERE id = ?", [id]);
    return res.json({ success: true, message: 'Crop entry removed.' });
  } catch (err) {
    console.error('Error deleting crop:', err);
    return res.status(500).json({ success: false, message: 'Server error removing crop.' });
  }
};

// 8. Mandi Prices
const getMarketPrices = async (req, res) => {
  try {
    const prices = await db.query(`
      SELECT p.*, m.name as market_name, m.district, c.name as crop_name
      FROM prices p
      JOIN markets m ON p.market_id = m.id
      JOIN crops c ON p.crop_id = c.id
      ORDER BY p.id DESC
    `);
    return res.json({ success: true, prices });
  } catch (err) {
    console.error('Error fetching market prices:', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving mandi prices.' });
  }
};

const createMarketPrice = async (req, res) => {
  try {
    const { market_id, crop_id, min_price, max_price, modal_price, arrival_qty } = req.body;

    await db.query(
      "INSERT INTO prices (market_id, crop_id, price_date, min_price, max_price, modal_price, arrival_qty) VALUES (?, ?, NOW(), ?, ?, ?, ?)",
      [market_id || 1, crop_id || 1, min_price || 20, max_price || 30, modal_price || 25, arrival_qty || 100]
    );

    return res.status(201).json({ success: true, message: 'Mandi price entry recorded.' });
  } catch (err) {
    console.error('Error creating market price:', err);
    return res.status(500).json({ success: false, message: 'Server error creating price entry.' });
  }
};

module.exports = {
  getDashboardOverview,
  getUsers,
  updateUser,
  toggleUserStatus,
  deleteUser,
  getFarmers,
  getOfficers,
  createOfficer,
  verifyOfficer,
  getAiRequests,
  getSales,
  createTransaction,
  getCrops,
  createCrop,
  deleteCrop,
  getMarketPrices,
  createMarketPrice
};
