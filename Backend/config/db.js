const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// In-Memory Database Fallback Data
let mem_users = [
  { id: 1, name: 'Agricultural Officer Muthu', email: 'muthu@agriculture.tn.gov.in', password: '', role: 'Government Officer', department: 'TN Agri Extension Wing', verification_status: 'Verified', status: 'Active', language: 'ta', created_at: '2026-06-10' },
  { id: 2, name: 'Farmer Ramasamy', email: 'ramasamy@farm.com', password: '', role: 'Farmer', department: '-', verification_status: 'Verified', status: 'Active', language: 'ta', created_at: '2026-06-12' },
  { id: 3, name: 'Exporter Harish', email: 'harish@agriexport.com', password: '', role: 'Exporter', department: 'Agri Export Corp', verification_status: 'Verified', status: 'Active', language: 'en', created_at: '2026-06-15' },
  { id: 4, name: 'Buyer Srinivasan', email: 'srinivasan@market.com', password: '', role: 'Buyer', department: 'Retail Agri Market', verification_status: 'Verified', status: 'Active', language: 'en', created_at: '2026-06-18' },
  { id: 5, name: 'Platform Admin', email: 'admin@smartagri.tn.gov.in', password: '', role: 'Admin', department: 'System Operations', verification_status: 'Verified', status: 'Active', language: 'en', created_at: '2026-01-01' },
  { id: 6, name: 'Farmer Velu', email: 'velu@farm.com', password: '', role: 'Farmer', department: '-', verification_status: 'Verified', status: 'Active', language: 'ta', created_at: '2026-07-01' },
  { id: 7, name: 'Farmer Kavitha', email: 'kavitha@farm.com', password: '', role: 'Farmer', department: '-', verification_status: 'Verified', status: 'Active', language: 'ta', created_at: '2026-07-05' },
  { id: 8, name: 'Officer Selvam', email: 'officer.selvam@tn.gov.in', password: '', role: 'Government Officer', department: 'Horticulture Department', verification_status: 'Verified', status: 'Active', language: 'en', created_at: '2026-07-10' }
];

// Hash seed passwords on startup
const hashSeedPasswords = async () => {
  try {
    const salt = await bcrypt.genSalt(10);
    for (let u of mem_users) {
      if (u.role === 'Admin') {
        u.password = await bcrypt.hash('admin123', salt);
      } else {
        u.password = await bcrypt.hash('password123', salt);
      }
    }
  } catch (err) {
    console.error('Error hashing seed passwords:', err);
  }
};
hashSeedPasswords();

let mem_farmers = [
  { id: 1, user_id: 2, district: 'Erode', village: 'Gobichettipalayam', farm_size: 4.5, water_source: 'Canal Irrigation', soil_type: 'Clayey loam', current_crop: 'Turmeric', previous_crop: 'Paddy', experience: 15, bank_details: 'SBI - A/C: 12345678901', insurance: 'SBI General' },
  { id: 2, user_id: 6, district: 'Coimbatore', village: 'Pollachi', farm_size: 3.0, water_source: 'Borewell', soil_type: 'Red Soil', current_crop: 'Coconut & Tomato', previous_crop: 'Maize', experience: 8, bank_details: 'Canara Bank - A/C: 98765432109', insurance: 'PMFBY' },
  { id: 3, user_id: 7, district: 'Thanjavur', village: 'Kumbakonam', farm_size: 6.0, water_source: 'Cauvery River Canal', soil_type: 'Alluvial', current_crop: 'Paddy (Ponni)', previous_crop: 'Pulses', experience: 20, bank_details: 'Indian Overseas Bank', insurance: 'PMFBY' }
];

let mem_ai_requests = [
  { id: 101, farmer_name: 'Farmer Ramasamy', user_id: 2, requested_date: '2026-07-23 10:15', crop_name: 'Paddy (Rice)', soil_details: 'Red Soil (Low Nitrogen)', recommendation_result: 'Recommended Urea 54kg/acre & DAP 30kg/acre with 3-split schedule.', type: 'Fertilizer Recommendation' },
  { id: 102, farmer_name: 'Farmer Velu', user_id: 6, requested_date: '2026-07-23 11:30', crop_name: 'Tomato', soil_details: 'Sandy Loam (Medium Moisture)', recommendation_result: 'Early Blight Detected (Confidence 94%). Treat with Copper Oxychloride 0.25%.', type: 'Disease Detection' },
  { id: 103, farmer_name: 'Farmer Kavitha', user_id: 7, requested_date: '2026-07-22 14:20', crop_name: 'Paddy', soil_details: 'Alluvial Soil (Cauvery Basin)', recommendation_result: 'High suitability for Paddy (Ponni) & Black Gram rotation.', type: 'Crop Recommendation' },
  { id: 104, farmer_name: 'Farmer Ramasamy', user_id: 2, requested_date: '2026-07-21 16:45', crop_name: 'Turmeric', soil_details: 'Clayey Loam', recommendation_result: 'Recommended Organic FYM 5 tons/acre + Panchagavya 3% spray.', type: 'Fertilizer Recommendation' },
  { id: 105, farmer_name: 'Farmer Velu', user_id: 6, requested_date: '2026-07-20 09:10', crop_name: 'Coconut', soil_details: 'Red Soil', recommendation_result: 'Whitefly surge risk detected. Deploy yellow sticky traps @ 10/acre.', type: 'Disease Detection' }
];

let mem_transactions = [
  { id: 501, transaction_id: 'TXN-9012', farmer_id: 2, farmer_name: 'Farmer Ramasamy', buyer_id: 4, buyer_name: 'ABC Export & Wholesale Co', product_name: 'Turmeric (Erode Grade A)', quantity: '500 kg', price_per_unit: 150, amount: 75000, crop_category: 'Spices', payment_status: 'Completed', transaction_date: '2026-07-23' },
  { id: 502, transaction_id: 'TXN-9013', farmer_id: 6, farmer_name: 'Farmer Velu', buyer_id: 4, buyer_name: 'Kovai Central Traders', product_name: 'Paddy (Ponni Rice)', quantity: '2000 kg', price_per_unit: 35, amount: 70000, crop_category: 'Cereals', payment_status: 'Completed', transaction_date: '2026-07-22' },
  { id: 503, transaction_id: 'TXN-9014', farmer_id: 7, farmer_name: 'Farmer Kavitha', buyer_id: 4, buyer_name: 'Buyer Srinivasan', product_name: 'Banana (Grand Naine)', quantity: '1500 kg', price_per_unit: 25, amount: 37500, crop_category: 'Fruits', payment_status: 'Completed', transaction_date: '2026-07-21' },
  { id: 504, transaction_id: 'TXN-9015', farmer_id: 2, farmer_name: 'Farmer Ramasamy', buyer_id: 3, buyer_name: 'Exporter Harish', product_name: 'Cotton (MCU-5)', quantity: '800 kg', price_per_unit: 65, amount: 52000, crop_category: 'Plantation Crops', payment_status: 'Pending', transaction_date: '2026-07-20' },
  { id: 505, transaction_id: 'TXN-9016', farmer_id: 6, farmer_name: 'Farmer Velu', buyer_id: 4, buyer_name: 'Oddanchatram Wholesale Mandi', product_name: 'Tomato (PKM-1)', quantity: '1200 kg', price_per_unit: 28, amount: 33600, crop_category: 'Vegetables', payment_status: 'Completed', transaction_date: '2026-07-19' }
];

const mem_crops = [
  { id: 1, name: 'Paddy (Rice)', season: 'Kharif', water_requirement: 'High', soil_requirement: 'Clayey or clay loam', duration: 135, investment_per_acre: 25000.00, expected_yield: 2.5, expected_profit: 45000.00, category: 'Cereals' },
  { id: 2, name: 'Sugarcane', season: 'Year-round', water_requirement: 'High', soil_requirement: 'Deep rich loamy soils', duration: 360, investment_per_acre: 45000.00, expected_yield: 40.0, expected_profit: 90000.00, category: 'Plantation Crops' },
  { id: 3, name: 'Turmeric', season: 'Kharif', water_requirement: 'Medium', soil_requirement: 'Sandy loam or clayey loam', duration: 270, investment_per_acre: 35000.00, expected_yield: 2.0, expected_profit: 75000.00, category: 'Spices' },
  { id: 4, name: 'Cotton', season: 'Kharif', water_requirement: 'Medium', soil_requirement: 'Deep black cotton soil', duration: 165, investment_per_acre: 20000.00, expected_yield: 1.2, expected_profit: 35000.00, category: 'Plantation Crops' },
  { id: 5, name: 'Banana', season: 'Year-round', water_requirement: 'High', soil_requirement: 'Rich well-drained loamy soil', duration: 330, investment_per_acre: 60000.00, expected_yield: 15.0, expected_profit: 120000.00, category: 'Fruits' },
  { id: 6, name: 'Tomato', season: 'Zaid', water_requirement: 'Medium', soil_requirement: 'Sandy loam', duration: 90, investment_per_acre: 22000.00, expected_yield: 6.0, expected_profit: 70000.00, category: 'Vegetables' }
];

const mem_markets = [
  { id: 1, name: 'Oddanchatram Market', district: 'Dindigul', state: 'Tamil Nadu' },
  { id: 2, name: 'Erode Turmeric Market', district: 'Erode', state: 'Tamil Nadu' },
  { id: 3, name: 'Coimbatore Market', district: 'Coimbatore', state: 'Tamil Nadu' },
  { id: 4, name: 'Koyambedu Wholesale', district: 'Chennai', state: 'Tamil Nadu' }
];

const mem_prices = [
  { id: 1, market_id: 2, crop_id: 3, price_date: new Date(), min_price: 95.00, max_price: 115.00, modal_price: 105.00, arrival_qty: 45.00 },
  { id: 2, market_id: 1, crop_id: 6, price_date: new Date(), min_price: 25.00, max_price: 35.00, modal_price: 30.00, arrival_qty: 85.00 },
  { id: 3, market_id: 3, crop_id: 1, price_date: new Date(), min_price: 32.00, max_price: 38.00, modal_price: 36.00, arrival_qty: 80.00 },
  { id: 4, market_id: 4, crop_id: 5, price_date: new Date(), min_price: 20.00, max_price: 26.00, modal_price: 24.00, arrival_qty: 250.00 }
];

let useMock = false;
let pool = null;

const initDb = async () => {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS !== undefined ? process.env.DB_PASS : '',
      database: process.env.DB_NAME || 'smart_agriculture',
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0
    });
    
    const conn = await pool.getConnection();
    console.log('Successfully connected to MySQL database.');
    conn.release();
  } catch (err) {
    console.warn(`\n[WARNING] MySQL connection failed (Error: ${err.message}).`);
    console.warn('Configuring IN-MEMORY MOCK DATABASE FALLBACK for investor demonstration.\n');
    useMock = true;
  }
};

initDb();

const query = async (sql, params) => {
  if (useMock) {
    return handleMockQuery(sql, params);
  }

  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (err) {
    console.error('MySQL Query Error, trying memory fallback: ', err.message);
    return handleMockQuery(sql, params);
  }
};

// SQL parser matching backend query operations
const handleMockQuery = (sql, params = []) => {
  const normalized = sql.replace(/\s+/g, ' ').trim();
  
  // 1. SELECT users BY email (Case-insensitive & trimmed)
  if (normalized.includes('SELECT * FROM users WHERE email = ?') || normalized.includes('LOWER(email) = ?')) {
    const targetEmail = String(params[0]).toLowerCase().trim();
    return mem_users.filter(u => u.email.toLowerCase().trim() === targetEmail);
  }
  
  // 2. SELECT user BY id
  if (normalized.includes('SELECT id, name, email, role, language, created_at FROM users WHERE id = ?')) {
    const found = mem_users.find(u => u.id === Number(params[0]));
    return found ? [found] : [];
  }

  // 3. SELECT count farmers / total users / ai_requests / sales sum
  if (normalized.includes("SELECT COUNT(*) as count FROM users WHERE role = 'Farmer'")) {
    const count = mem_users.filter(u => u.role === 'Farmer').length;
    return [{ count }];
  }

  if (normalized.includes("SELECT COUNT(*) as count FROM users")) {
    return [{ count: mem_users.length }];
  }

  if (normalized.includes("SELECT COUNT(*) as count FROM ai_requests")) {
    return [{ count: mem_ai_requests.length }];
  }

  if (normalized.includes("SELECT SUM(amount) as totalSales FROM transactions")) {
    const total = mem_transactions.reduce((acc, t) => acc + (Number(t.amount) || 0), 0);
    return [{ totalSales: total }];
  }

  // 4. SELECT users with filters
  if (normalized.includes("FROM users WHERE 1=1")) {
    let result = [...mem_users];
    if (normalized.includes("AND role = ?") && params.length > 0) {
      result = result.filter(u => u.role === params[0]);
    }
    if (normalized.includes("AND (name LIKE ? OR email LIKE ?)") && params.length > 0) {
      const q = String(params[params.length - 1]).replace(/%/g, '').toLowerCase();
      result = result.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }
    return result;
  }

  if (normalized.includes("SELECT id, name, email, role, language, created_at, status FROM users")) {
    return mem_users;
  }

  // 5. UPDATE users
  if (normalized.includes("UPDATE users SET name = ?")) {
    const id = Number(params[4]);
    const user = mem_users.find(u => u.id === id);
    if (user) {
      user.name = params[0];
      user.email = params[1];
      user.role = params[2];
      user.status = params[3];
    }
    return { affectedRows: 1 };
  }

  if (normalized.includes("UPDATE users SET status = ?")) {
    const id = Number(params[1]);
    const user = mem_users.find(u => u.id === id);
    if (user) user.status = params[0];
    return { affectedRows: 1 };
  }

  if (normalized.includes("UPDATE users SET verification_status = ?")) {
    const id = Number(params[1]);
    const user = mem_users.find(u => u.id === id);
    if (user) user.verification_status = params[0];
    return { affectedRows: 1 };
  }

  // 6. DELETE FROM users
  if (normalized.includes("DELETE FROM users WHERE id = ?")) {
    const id = Number(params[0]);
    mem_users = mem_users.filter(u => u.id !== id);
    return { affectedRows: 1 };
  }

  // 7. INSERT INTO users
  if (normalized.includes('INSERT INTO users')) {
    const id = mem_users.length + 1;
    mem_users.push({
      id,
      name: params[0],
      email: params[1],
      password: params[2],
      role: params[3],
      department: params[4] || '-',
      verification_status: params[5] || 'Verified',
      status: params[6] || 'Active',
      language: params[7] || 'en',
      created_at: new Date().toISOString().split('T')[0]
    });
    return { insertId: id };
  }

  // 8. SELECT farmers
  if (normalized.includes('FROM users u LEFT JOIN farmers f')) {
    return mem_users
      .filter(u => u.role === 'Farmer')
      .map(u => {
        const f = mem_farmers.find(farm => farm.user_id === u.id);
        return {
          user_id: u.id,
          name: u.name,
          email: u.email,
          created_at: u.created_at,
          status: u.status,
          farmer_id: f ? f.id : u.id,
          district: f ? f.district : 'Coimbatore',
          village: f ? f.village : 'Central Block',
          farm_size: f ? f.farm_size : 3.0,
          soil_type: f ? f.soil_type : 'Red Soil',
          water_source: f ? f.water_source : 'Borewell',
          current_crop: f ? f.current_crop : 'Paddy',
          experience: f ? f.experience : 5
        };
      });
  }

  // 9. SELECT officers
  if (normalized.includes("FROM users WHERE role IN ('Government Officer'")) {
    return mem_users.filter(u => ['Government Officer', 'Officer', 'Agriculture Officer', 'Extension Officer'].includes(u.role));
  }

  // 10. SELECT ai_requests
  if (normalized.includes("FROM ai_requests WHERE 1=1")) {
    let result = [...mem_ai_requests];
    if (normalized.includes("AND type = ?") && params.length > 0) {
      result = result.filter(a => a.type === params[0]);
    }
    return result;
  }
  if (normalized.includes("SELECT * FROM ai_requests")) {
    return mem_ai_requests;
  }

  // 11. SELECT transactions / sales
  if (normalized.includes("FROM transactions WHERE 1=1")) {
    let result = [...mem_transactions];
    if (normalized.includes("AND farmer_name LIKE ?") && params.length > 0) {
      const q = String(params[0]).replace(/%/g, '').toLowerCase();
      result = result.filter(t => t.farmer_name.toLowerCase().includes(q));
    }
    if (normalized.includes("AND buyer_name LIKE ?") && params.length > 0) {
      const q = String(params[params.length - 1]).replace(/%/g, '').toLowerCase();
      result = result.filter(t => t.buyer_name.toLowerCase().includes(q));
    }
    if (normalized.includes("AND crop_category = ?") && params.length > 0) {
      result = result.filter(t => t.crop_category === params[0]);
    }
    return result;
  }

  if (normalized.includes("INSERT INTO transactions")) {
    const id = mem_transactions.length + 501;
    mem_transactions.unshift({
      id,
      transaction_id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      farmer_name: params[0],
      buyer_name: params[1],
      product_name: params[2],
      quantity: params[3],
      price_per_unit: params[4],
      amount: params[5],
      crop_category: params[6] || 'Vegetables',
      payment_status: params[7] || 'Completed',
      transaction_date: new Date().toISOString().split('T')[0]
    });
    return { insertId: id };
  }

  // 12. SELECT crops & prices
  if (normalized.includes('SELECT * FROM crops')) {
    return mem_crops;
  }
  if (normalized.includes('INSERT INTO crops')) {
    const id = mem_crops.length + 1;
    mem_crops.unshift({
      id,
      name: params[0],
      season: params[1],
      water_requirement: params[2],
      soil_requirement: params[3],
      duration: params[4],
      investment_per_acre: params[5],
      expected_yield: params[6],
      expected_profit: params[7],
      category: params[8]
    });
    return { insertId: id };
  }
  if (normalized.includes('DELETE FROM crops WHERE id = ?')) {
    const id = Number(params[0]);
    mem_crops = mem_crops.filter(c => c.id !== id);
    return { affectedRows: 1 };
  }

  if (normalized.includes('FROM prices p JOIN markets m JOIN crops c')) {
    return mem_prices.map(p => {
      const m = mem_markets.find(mark => mark.id === p.market_id);
      const c = mem_crops.find(crop => crop.id === p.crop_id);
      return {
        ...p,
        market_name: m ? m.name : 'Mandi',
        district: m ? m.district : 'Erode',
        crop_name: c ? c.name : 'Crop'
      };
    });
  }

  if (normalized.includes('INSERT INTO prices')) {
    const id = mem_prices.length + 1;
    mem_prices.unshift({
      id,
      market_id: params[0],
      crop_id: params[1],
      price_date: new Date(),
      min_price: params[2],
      max_price: params[3],
      modal_price: params[4],
      arrival_qty: params[5]
    });
    return { insertId: id };
  }

  return [];
};

module.exports = {
  pool,
  query
};
