-- SQL Database Schema for Smart Agriculture Platform

CREATE DATABASE IF NOT EXISTS smart_agriculture;
USE smart_agriculture;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('Farmer', 'Buyer', 'Exporter', 'Government Officer', 'Admin', 'Transport Provider', 'Cold Storage Owner', 'Bank Officer') NOT NULL,
  language VARCHAR(10) DEFAULT 'en',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Districts Table
CREATE TABLE IF NOT EXISTS districts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  major_crops TEXT,
  description TEXT
);

-- 3. Farmers Table
CREATE TABLE IF NOT EXISTS farmers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  district VARCHAR(100) NOT NULL,
  village VARCHAR(100),
  farm_size DECIMAL(10,2), -- in acres
  water_source VARCHAR(100), -- Open Well, Borewell, Canal, Rainfed
  soil_type VARCHAR(100), -- Red, Black, Alluvial, Clay, Sandy
  current_crop VARCHAR(100),
  previous_crop VARCHAR(100),
  experience INT, -- in years
  bank_details TEXT,
  insurance VARCHAR(255),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. Crops Table
CREATE TABLE IF NOT EXISTS crops (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  season VARCHAR(50), -- Kharif, Rabi, Zaid, Year-round
  water_requirement VARCHAR(50), -- High, Medium, Low
  soil_requirement TEXT,
  duration INT, -- in days
  investment_per_acre DECIMAL(10,2),
  expected_yield DECIMAL(10,2), -- tons per acre
  expected_profit DECIMAL(10,2), -- per acre
  export_opportunity BOOLEAN DEFAULT FALSE,
  risk_score INT DEFAULT 3 -- 1 (low) to 5 (high)
);

-- 5. Markets Table
CREATE TABLE IF NOT EXISTS markets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  district VARCHAR(100) NOT NULL
);

-- 6. Prices Table (District Wise & Market Wise Live Prices)
CREATE TABLE IF NOT EXISTS prices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  market_id INT NOT NULL,
  crop_id INT NOT NULL,
  price_date DATE NOT NULL,
  min_price DECIMAL(10,2) NOT NULL,
  max_price DECIMAL(10,2) NOT NULL,
  modal_price DECIMAL(10,2) NOT NULL,
  arrival_qty DECIMAL(10,2), -- in tons
  yesterday_price DECIMAL(10,2),
  predicted_tomorrow DECIMAL(10,2),
  demand ENUM('High', 'Medium', 'Low') DEFAULT 'Medium',
  supply ENUM('High', 'Medium', 'Low') DEFAULT 'Medium',
  FOREIGN KEY (market_id) REFERENCES markets(id) ON DELETE CASCADE,
  FOREIGN KEY (crop_id) REFERENCES crops(id) ON DELETE CASCADE
);

-- 7. Weather Table (Real-Time Weather)
CREATE TABLE IF NOT EXISTS weather (
  id INT AUTO_INCREMENT PRIMARY KEY,
  district VARCHAR(100) NOT NULL,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  temp DECIMAL(5,2) NOT NULL,
  humidity DECIMAL(5,2) NOT NULL,
  wind_speed DECIMAL(5,2) NOT NULL,
  rainfall DECIMAL(5,2) DEFAULT 0.00,
  uv_index INT DEFAULT 0,
  sunrise VARCHAR(10),
  sunset VARCHAR(10),
  rain_alert VARCHAR(255) DEFAULT NULL,
  cyclone_alert VARCHAR(255) DEFAULT NULL
);

-- 8. Government Schemes Table
CREATE TABLE IF NOT EXISTS schemes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  eligibility TEXT,
  subsidy_pct INT DEFAULT 0,
  website_url VARCHAR(255)
);

-- 9. Export Data Table (Export Advisor details)
CREATE TABLE IF NOT EXISTS exports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  crop_id INT NOT NULL,
  country VARCHAR(100) NOT NULL,
  demand_level ENUM('High', 'Medium', 'Low') DEFAULT 'Medium',
  certs_required TEXT,
  documentation TEXT,
  shipping_method VARCHAR(100),
  port VARCHAR(100), -- Chennai, Thoothukudi
  expected_profit DECIMAL(10,2),
  subsidies TEXT,
  FOREIGN KEY (crop_id) REFERENCES crops(id) ON DELETE CASCADE
);

-- 10. Import Data Table
CREATE TABLE IF NOT EXISTS imports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  crop_id INT NOT NULL,
  country VARCHAR(100) NOT NULL,
  volume DECIMAL(10,2), -- in tons
  FOREIGN KEY (crop_id) REFERENCES crops(id) ON DELETE CASCADE
);

-- 11. Transport Table
CREATE TABLE IF NOT EXISTS transport (
  id INT AUTO_INCREMENT PRIMARY KEY,
  provider_name VARCHAR(150) NOT NULL,
  vehicle_type VARCHAR(100) NOT NULL, -- Mini Truck, Tempo, Container, Cold Transport
  capacity DECIMAL(10,2), -- in tons
  cost_per_km DECIMAL(10,2) NOT NULL,
  contact_info VARCHAR(100),
  live_status VARCHAR(100) DEFAULT 'Available'
);

-- 12. Cold Storage Table
CREATE TABLE IF NOT EXISTS cold_storage (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  district VARCHAR(100) NOT NULL,
  capacity DECIMAL(10,2) NOT NULL, -- in tons
  available_capacity DECIMAL(10,2) NOT NULL,
  rental_cost DECIMAL(10,2) NOT NULL, -- per ton per day
  contact_info VARCHAR(100)
);

-- 13. Loans Table
CREATE TABLE IF NOT EXISTS loans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bank_name VARCHAR(150) NOT NULL,
  scheme_name VARCHAR(150) NOT NULL,
  interest_rate DECIMAL(5,2) NOT NULL,
  max_amount DECIMAL(15,2) NOT NULL,
  duration_years INT NOT NULL,
  eligibility TEXT
);

-- 14. Insurance Table
CREATE TABLE IF NOT EXISTS insurance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  provider VARCHAR(150) NOT NULL,
  scheme_name VARCHAR(150) NOT NULL,
  premium_rate DECIMAL(5,2) NOT NULL,
  coverage_per_acre DECIMAL(10,2) NOT NULL
);

-- 15. Orders Table (Marketplace)
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  buyer_id INT NOT NULL,
  farmer_id INT NOT NULL,
  crop_id INT NOT NULL,
  quantity DECIMAL(10,2) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  status ENUM('Pending', 'Negotiating', 'Accepted', 'Shipped', 'Delivered', 'Cancelled') DEFAULT 'Pending',
  payment_status ENUM('Unpaid', 'Paid') DEFAULT 'Unpaid',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (crop_id) REFERENCES crops(id) ON DELETE CASCADE
);

-- 16. Payments Table
CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  method VARCHAR(50) NOT NULL, -- UPI, NetBanking, Card, Cash
  status ENUM('Pending', 'Success', 'Failed') DEFAULT 'Pending',
  transaction_ref VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- 17. Chats Table (AI Chatbot history)
CREATE TABLE IF NOT EXISTS chats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  session_id VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  reply TEXT NOT NULL,
  sender ENUM('User', 'AI') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 18. Voice Logs Table
CREATE TABLE IF NOT EXISTS voice_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  spoken_text TEXT NOT NULL,
  intent VARCHAR(100),
  reply_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 19. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('Push', 'SMS', 'WhatsApp', 'Email', 'Voice') NOT NULL,
  status ENUM('Unread', 'Read') DEFAULT 'Unread',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 20. Predictions Table (AI yield and profit predictions)
CREATE TABLE IF NOT EXISTS predictions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  farmer_id INT NOT NULL,
  crop_id INT NOT NULL,
  predicted_yield DECIMAL(10,2) NOT NULL, -- tons per acre
  estimated_profit DECIMAL(10,2) NOT NULL,
  confidence_score DECIMAL(5,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (crop_id) REFERENCES crops(id) ON DELETE CASCADE
);

-- 21. Seasons Table (Multilingual Seasons Data)
CREATE TABLE IF NOT EXISTS seasons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  season_key VARCHAR(50) NOT NULL,
  lang VARCHAR(10) NOT NULL,
  name VARCHAR(100) NOT NULL,
  sowing_period VARCHAR(100),
  harvesting_period VARCHAR(100),
  suitable_crops TEXT,
  weather_conditions TEXT,
  farming_tips TEXT
);
