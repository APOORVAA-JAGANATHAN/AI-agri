-- Seed data for Smart Agriculture Platform
USE smart_agriculture;

-- 1. Populate Districts (all 38 Tamil Nadu districts)
INSERT INTO districts (name, major_crops, description) VALUES
('Ariyalur', 'Cashew, Paddy, Sugarcane', 'Known for cashew plantations and limestone deposits in central Tamil Nadu.'),
('Chengalpattu', 'Paddy, Groundnut, Vegetables', 'Coastal district with diverse agriculture and industrial hubs near Chennai.'),
('Chennai', 'None (Urban)', 'Capital city district, primary export port and wholesale trade hub.'),
('Coimbatore', 'Coconut, Cotton, Maize, Tea', 'Major industrial and agricultural education hub, famous for coconut and cotton.'),
('Cuddalore', 'Paddy, Cashew, Sugarcane', 'Coastal district with extensive cashew cultivation and fertile river basins.'),
('Dharmapuri', 'Millets, Mango, Tomato', 'Key producer of mangoes and rainfed millets in northwestern region.'),
('Dindigul', 'Vegetables, Paddy, Maize, Cotton', 'Houses the major vegetable market at Oddanchatram, famous for flowers and hills.'),
('Erode', 'Turmeric, Paddy, Sugarcane, Banana', 'The Turmeric City of India, rich in canal-irrigated agriculture.'),
('Kallakurichi', 'Paddy, Sugarcane, Black Gram', 'Formed from Villupuram, highly dependent on agriculture and sugarcane mills.'),
('Kanchipuram', 'Paddy, Groundnut, Sugarcane', 'Famous for silk and rich paddy cultivation in Palar river basin.'),
('Kanyakumari', 'Rubber, Coconut, Banana, Clove', 'Southernmost district with high rainfall, rubber estates, and coastal fisheries.'),
('Karur', 'Moringa, Banana, Paddy, Sugarcane', 'Major exporter of Moringa (drumstick) products, located along Cauvery river.'),
('Krishnagiri', 'Mango, Tomato, Flowers, Beans', 'The Mango Capital of Tamil Nadu, key exporter of fresh mango pulp.'),
('Madurai', 'Paddy, Jasmine, Pulses', 'Culturally prominent, world-famous for Madurai Malli (Jasmine flower).'),
('Mayiladuthurai', 'Paddy, Coconut, Black Gram', 'Delta district with rich alluvial soil from Cauvery, prime paddy region.'),
('Nagapattinam', 'Paddy, Pulses, Mangoes', 'Coastal delta district highly focused on marine fishing and paddy.'),
('Namakkal', 'Tapioca, Onion, Groundnut, Maize', 'Egg City of India, large poultry sector and tapioca starch production.'),
('Nilgiris', 'Tea, Coffee, Potato, Carrot', 'Hill station with tea estates and temperate vegetable farming.'),
('Perambalur', 'Small Onion, Maize, Cotton', 'Leading producer of small onions (shallots) and cotton in Tamil Nadu.'),
('Pudukkottai', 'Paddy, Groundnut, Coconut', 'Dryland farming with significant groundnut and coconut fields.'),
('Ramanathapuram', 'Chilli, Coconut, Paddy', 'Coastal district famous for dry-chilli (Mundu) and multi-cropping.'),
('Ranipet', 'Paddy, Groundnut, Vegetables', 'Located in northern TN, diverse agriculture along with leather industries.'),
('Salem', 'Tapioca, Mango, Paddy, Turmeric', 'Famous for Malgova mangoes and extensive tapioca/sago processing industries.'),
('Sivaganga', 'Paddy, Coconut, Sugarcane', 'Dry zone with paddy and widespread coconut groves.'),
('Tenkasi', 'Paddy, Lemon, Coconut, Banana', 'Formed from Tirunelveli, famous for Courtallam waterfalls and lemon orchards.'),
('Thanjavur', 'Paddy, Coconut, Banana, Sugarcane', 'The Rice Bowl of Tamil Nadu, heart of the Cauvery delta.'),
('Theni', 'Banana, Grapes, Cardamom, Vegetables', 'Nestled in Western Ghats, major producer of green bananas and grapes.'),
('Thoothukudi', 'Banana, Onion, Chilli, Green Gram', 'Major shipping port district with dry-land farming and salt pans.'),
('Tiruchirappalli', 'Banana, Paddy, Sugarcane, Pulses', 'Cauvery-fed agricultural hub, central logistics node for farming.'),
('Tirunelveli', 'Paddy, Banana, Coconut, Cotton', 'Fed by Thamirabarani river, rich paddy and banana crop system.'),
('Tirupathur', 'Paddy, Groundnut, Coconut', 'Formed from Vellore, mountainous terrain with mixed agriculture.'),
('Tiruppur', 'Coconut, Maize, Cotton, Vegetables', 'Textile capital, major producer of coconut and animal feed maize.'),
('Tiruvallur', 'Paddy, Groundnut, Vegetables', 'Northern district feed reservoir supplying fruits/vegetables to Chennai.'),
('Tiruvannamalai', 'Paddy, Groundnut, Sugarcane', 'Top paddy producing district in Tamil Nadu, spiritual and farming hub.'),
('Tiruvarur', 'Paddy, Green Gram, Black Gram', 'Delta district with intensive paddy-pulse crop rotation.'),
('Vellore', 'Paddy, Groundnut, Sugarcane, Banana', 'Rich farming fields along the Palar river valley.'),
('Viluppuram', 'Paddy, Sugarcane, Groundnut', 'Top producer of paddy and groundnut in the northern plains.'),
('Virudhunagar', 'Cotton, Maize, Red Gram', 'Dry farming region, hub for cotton ginning and matchbox industries.');

-- 2. Populate Crops
INSERT INTO crops (name, season, water_requirement, soil_requirement, duration, investment_per_acre, expected_yield, expected_profit, export_opportunity, risk_score) VALUES
('Paddy (Ponni)', 'Kharif', 'High', 'Clayey or clay loam soils that retain water', 135, 25000.00, 2.5, 45000.00, TRUE, 2),
('Sugarcane', 'Year-round', 'High', 'Deep rich loamy soils with good drainage', 360, 45000.00, 40.0, 90000.00, FALSE, 2),
('Turmeric (Erode Local)', 'Kharif', 'Medium', 'Sandy loam or clayey loam soils', 270, 35000.00, 2.0, 75000.00, TRUE, 3),
('Cotton', 'Kharif', 'Medium', 'Deep black cotton soil or alluvial soil', 165, 20000.00, 1.2, 35000.00, TRUE, 4),
('Banana (Grand Naine)', 'Year-round', 'High', 'Rich well-drained loamy soil, pH 6-7.5', 330, 60000.00, 15.0, 120000.00, TRUE, 3),
('Groundnut', 'Rabi', 'Low', 'Sandy loam or well-drained sandy soils', 115, 18000.00, 1.0, 25000.00, TRUE, 3),
('Maize', 'Rabi', 'Low', 'Fertile well-drained loamy soils', 110, 15000.00, 3.0, 22000.00, FALSE, 2),
('Mango (Alphonso)', 'Year-round', 'Low', 'Deep, rich loamy soil, slightly acidic', 365, 30000.00, 5.0, 150000.00, TRUE, 3),
('Small Onion (Shallots)', 'Rabi', 'Medium', 'Rich sandy loam to clay loam, pH 6-7', 90, 35000.00, 4.0, 85000.00, TRUE, 4),
('Moringa (Drumstick)', 'Year-round', 'Low', 'Sandy loam to loam, highly drought-tolerant', 180, 12000.00, 10.0, 60000.00, TRUE, 2);

-- 3. Populate Markets
INSERT INTO markets (name, district) VALUES
('Oddanchatram Vegetable Market', 'Dindigul'),
('Koyambedu Wholesale Market', 'Chennai'),
('Erode Turmeric Market', 'Erode'),
('Coimbatore Central Market', 'Coimbatore'),
('Madurai Mattuthavani Market', 'Madurai'),
('Trichy Gandhi Market', 'Tiruchirappalli'),
('Salem Central Market', 'Salem'),
('Tiruppur Vegetable Market', 'Tiruppur'),
('Panruti Cashew Market', 'Cuddalore'),
('Thoothukudi Port Market', 'Thoothukudi');

-- 4. Populate Live Prices
INSERT INTO prices (market_id, crop_id, price_date, min_price, max_price, modal_price, arrival_qty, yesterday_price, predicted_tomorrow, demand, supply) VALUES
(1, 9, CURDATE(), 45.00, 55.00, 50.00, 120.50, 48.00, 52.00, 'High', 'Medium'),   -- Small Onion at Oddanchatram
(2, 5, CURDATE(), 20.00, 26.00, 24.00, 250.00, 25.00, 23.50, 'Medium', 'High'), -- Banana at Koyambedu
(3, 3, CURDATE(), 90.00, 110.00, 105.00, 45.00, 103.00, 107.00, 'High', 'Low'),  -- Turmeric at Erode
(4, 1, CURDATE(), 32.00, 38.00, 36.00, 80.00, 36.00, 36.50, 'Medium', 'Medium'),-- Paddy at Coimbatore
(5, 10, CURDATE(), 18.00, 25.00, 22.00, 30.00, 20.00, 23.00, 'High', 'Low'),    -- Moringa at Madurai
(6, 5, CURDATE(), 19.00, 24.00, 22.00, 95.00, 22.50, 22.00, 'Medium', 'Medium'),-- Banana at Trichy
(7, 8, CURDATE(), 60.00, 85.00, 75.00, 15.00, 72.00, 76.50, 'High', 'Low'),     -- Mango at Salem
(8, 4, CURDATE(), 58.00, 68.00, 64.00, 60.00, 65.00, 63.50, 'Medium', 'Medium');-- Cotton at Tiruppur

-- 5. Populate Real-Time Weather
INSERT INTO weather (district, recorded_at, temp, humidity, wind_speed, rainfall, uv_index, sunrise, sunset, rain_alert, cyclone_alert) VALUES
('Coimbatore', CURRENT_TIMESTAMP, 28.5, 62.0, 14.5, 0.0, 8, '06:05 AM', '06:40 PM', NULL, NULL),
('Erode', CURRENT_TIMESTAMP, 31.0, 58.0, 12.0, 0.0, 9, '06:04 AM', '06:39 PM', NULL, NULL),
('Salem', CURRENT_TIMESTAMP, 30.2, 55.0, 10.5, 0.0, 9, '06:03 AM', '06:38 PM', NULL, NULL),
('Madurai', CURRENT_TIMESTAMP, 33.5, 52.0, 15.0, 0.0, 10, '06:06 AM', '06:37 PM', NULL, NULL),
('Tiruchirappalli', CURRENT_TIMESTAMP, 32.0, 56.0, 13.0, 0.0, 9, '06:03 AM', '06:36 PM', NULL, NULL),
('Thanjavur', CURRENT_TIMESTAMP, 31.5, 65.0, 16.2, 2.5, 8, '06:01 AM', '06:34 PM', 'Light showers expected evening', NULL),
('Nilgiris', CURRENT_TIMESTAMP, 18.0, 85.0, 18.5, 12.0, 5, '06:07 AM', '06:42 PM', 'Heavy rain warning for hills', NULL),
('Kanyakumari', CURRENT_TIMESTAMP, 29.0, 78.0, 22.0, 8.4, 7, '06:10 AM', '06:38 PM', 'Windy with scattered rains', 'Rough sea warning for fishermen'),
('Chennai', CURRENT_TIMESTAMP, 34.0, 72.0, 19.5, 0.0, 9, '05:58 AM', '06:33 PM', NULL, NULL),
('Thoothukudi', CURRENT_TIMESTAMP, 32.8, 68.0, 24.0, 0.0, 10, '06:07 AM', '06:35 PM', NULL, NULL);

-- 6. Populate Government Schemes
INSERT INTO schemes (name, description, eligibility, subsidy_pct, website_url) VALUES
('PM-KISAN (Tamil Nadu)', 'Provides an income support of Rs. 6,000 per year in three equal installments to all landholding farmer families.', 'All landholding farmer families across Tamil Nadu.', 100, 'https://pmkisan.gov.in'),
('TN Unified Crop Insurance Scheme (Pradhan Mantri Fasal Bima Yojana)', 'Provides financial support to farmers suffering crop loss/damage arising out of natural calamities.', 'All farmers growing notified crops in notified areas.', 90, 'https://pmfby.gov.in'),
('TN Micro Irrigation Subsidy Scheme', 'Promotes drip and sprinkler irrigation. 100% subsidy for small/marginal farmers and 75% for other farmers.', 'Small and marginal farmers get 100% subsidy (up to 5 acres). Others get 75% subsidy.', 100, 'http://www.tnhorticulture.tn.gov.in'),
('TN Organic Farming Promotion Scheme', 'Provides assistance for setting up vermicompost units, organic certification, and training on bio-fertilizers.', 'Farmers interested in organic conversion and groups forming FPOs.', 50, 'https://www.tn.gov.in/agriculture'),
('National Agriculture Development Programme (NADP)', 'Assistance for agricultural machinery, post-harvest infrastructure, and seeds distribution.', 'Individual farmers, self-help groups, and FPOs.', 60, 'https://www.tn.gov.in');

-- 7. Populate Export Data
INSERT INTO exports (crop_id, country, demand_level, certs_required, documentation, shipping_method, port, expected_profit, subsidies) VALUES
(3, 'USA', 'High', 'Phytosanitary Certificate, FDA Registration, Spices Board Certificate', 'Invoice, Bill of Lading, Packing List, Certificate of Origin', 'Sea Freight (Container)', 'Chennai Port', 150000.00, '10% export transport subsidy from Spices Board'),
(9, 'Malaysia', 'High', 'Phytosanitary Certificate, FSSAI Export License', 'Commercial Invoice, Phytosanitary Certificate, Customs Declarations', 'Sea Freight (Reefer Container)', 'Thoothukudi Port', 120000.00, 'MEIS (Merchandise Exports from India Scheme) benefits 5%'),
(5, 'UAE', 'High', 'Phytosanitary Certificate, GlobalGAP Certification', 'Certificate of Origin, Invoice, Health Certificate', 'Air / Sea Freight', 'Chennai Port', 200000.00, 'APEDA transport subsidy support'),
(10, 'Germany', 'Medium', 'Phytosanitary Certificate, Organic Certification (EU Standard)', 'Certificate of Analysis, Bill of Lading, Certificate of Origin', 'Sea Freight', 'Thoothukudi Port', 180000.00, 'APEDA infrastructure support scheme'),
(4, 'China', 'Medium', 'Phytosanitary Certificate, Cotton Corporation Registration', 'Certificate of Origin, Textile Board Certificate', 'Sea Freight', 'Chennai Port', 90000.00, 'Interest equalization scheme on pre-shipment credit');

-- 8. Populate Import Data
INSERT INTO imports (crop_id, country, volume) VALUES
(6, 'Indonesia', 45000.00), -- Groundnut imports
(7, 'Ukraine', 120000.00);  -- Maize imports

-- 9. Populate Transport Providers
INSERT INTO transport (provider_name, vehicle_type, capacity, cost_per_km, contact_info, live_status) VALUES
('Kovai Agri Transports', 'Mini Truck (Tata Ace)', 1.5, 12.00, '+91 9443210123', 'Available'),
('Nellai Cold Logistics', 'Cold Transport (Reefer)', 10.0, 35.00, '+91 9443567890', 'In Transit'),
('Trichy Cargo Movers', 'Tempo (Mahindra Bolero)', 3.0, 18.00, '+91 9444890123', 'Available'),
('Chennai Port Containers', 'Container Truck', 20.0, 55.00, '+91 9840123456', 'Available'),
('Salem Farmer Transport Services', 'Mini Truck', 2.0, 14.00, '+91 9500678912', 'Available');

-- 10. Populate Cold Storage
INSERT INTO cold_storage (name, district, capacity, available_capacity, rental_cost, contact_info) VALUES
('Erode Turmeric & Seed Cold Storage', 'Erode', 500.0, 240.0, 10.00, '+91 424 223344'),
('Oddanchatram Vegetable Cold Storage', 'Dindigul', 300.0, 15.0, 15.00, '+91 4551 223344'),
('Koyambedu Wholesale Cold Chamber', 'Chennai', 1000.0, 450.0, 20.00, '+91 44 24791122'),
('Thanjavur Horticultural Cold Storage', 'Thanjavur', 250.0, 180.0, 12.00, '+91 4362 225588'),
('Nilgiris Potato Cold Store', 'Nilgiris', 400.0, 320.0, 8.00, '+91 423 244556');

-- 11. Populate Loans
INSERT INTO loans (bank_name, scheme_name, interest_rate, max_amount, duration_years, eligibility) VALUES
('State Bank of India', 'Kisan Credit Card (KCC)', 7.00, 300000.00, 5, 'All farmers, owner cultivators, sharecroppers, tenant farmers.'),
('Canara Bank', 'Agriculture Gold Loan', 7.75, 2000000.00, 2, 'Farmers having agricultural land in their name and gold ornaments.'),
('NABARD / TN Co-op Bank', 'Micro Irrigation Loan', 4.50, 500000.00, 7, 'Farmers implementing drip/sprinkler systems under government schemes.'),
('Indian Overseas Bank', 'Tractor & Agri Machinery Loan', 8.50, 1500000.00, 9, 'Farmers holding at least 3 acres of perennial irrigated land.');

-- 12. Populate Insurance
INSERT INTO insurance (provider, scheme_name, premium_rate, coverage_per_acre) VALUES
('AIC of India', 'PMFBY Kharif Paddy', 2.00, 35000.00),
('ICICI Lombard GIC', 'Weather Based Crop Insurance (Banana)', 5.00, 80000.00),
('SBI General Insurance', 'Sugarcane Yield Insurance', 2.50, 60000.00),
('HDFC ERGO GIC', 'Turmeric Weather Index Insurance', 4.00, 70000.00);

-- 13. Create a Default Admin User (Password is 'admin123' bcrypt hash generated later or clear during init)
INSERT INTO users (name, email, password, role, language) VALUES
('Agricultural Officer Muthu', 'muthu@agriculture.tn.gov.in', '$2a$10$wN1FqM5gG38j9vSzeQ6HieF6mK6gG87bYm.456789abcdefg', 'Government Officer', 'ta'),
('Farmer Ramasamy', 'ramasamy@farm.com', '$2a$10$wN1FqM5gG38j9vSzeQ6HieF6mK6gG87bYm.456789abcdefg', 'Farmer', 'ta'),
('Exporter Harish', 'harish@agriexport.com', '$2a$10$wN1FqM5gG38j9vSzeQ6HieF6mK6gG87bYm.456789abcdefg', 'Exporter', 'en'),
('Buyer Srinivasan', 'srinivasan@market.com', '$2a$10$wN1FqM5gG38j9vSzeQ6HieF6mK6gG87bYm.456789abcdefg', 'Buyer', 'en'),
('Platform Admin', 'admin@smartagri.tn.gov.in', '$2a$10$wN1FqM5gG38j9vSzeQ6HieF6mK6gG87bYm.456789abcdefg', 'Admin', 'en');

-- Populate a default farmer profile
INSERT INTO farmers (user_id, district, village, farm_size, water_source, soil_type, current_crop, previous_crop, experience, bank_details, insurance) VALUES
(2, 'Erode', 'Gobichettipalayam', 4.5, 'Canal Irrigation', 'Clayey loam', 'Turmeric', 'Paddy', 15, 'State Bank of India - A/C: 12345678901 - IFSC: SBIN0001234', 'SBI General Insurance - Policy: SUG-998822');

-- Populate Seasons Seed Data
INSERT INTO seasons (season_key, lang, name, sowing_period, harvesting_period, suitable_crops, weather_conditions, farming_tips) VALUES
('kharif', 'en', 'Kharif Season', 'June - July', 'September - October', 'Paddy, Turmeric, Maize, Cotton', 'Hot & Humid, high monsoon rainfall', 'Maintain standing water for paddy fields, ensure proper soil drainage.'),
('rabi', 'en', 'Rabi Season', 'October - November', 'February - March', 'Groundnut, Small Onion, Wheat, Mustard', 'Cool & Dry, moderate moisture', 'Focus on micro-irrigation and potash fertilization.'),
('zaid', 'en', 'Zaid Season', 'March - April', 'May - June', 'Watermelon, Cucumber, Muskmelon, Bitter Gourd', 'Warm & Dry, long sunny days', 'Provide frequent light watering, use organic mulch to retain moisture.'),
('summer', 'en', 'Summer Season', 'April - May', 'July - August', 'Millets, Black Gram, Green Gram, Fodder Crops', 'Intense heat, dry spells', 'Focus on deep root irrigation, utilize windbreaks to shield crops.'),

('kharif', 'ta', 'காரிஃப் பருவம்', 'ஜூன் - ஜூலை', 'செப்டம்பர் - அக்டோபர்', 'நெல், மஞ்சள், சோளம், பருத்தி', 'வெப்பம் மற்றும் ஈரப்பதம், அதிக பருவமழை', 'நெல் வயல்களில் நீர் தேங்குவதை பராமரிக்கவும், வடிகால் வசதியை உறுதி செய்யவும்.'),
('rabi', 'ta', 'ரபி பருவம்', 'அக்டோபர் - நவம்பர்', 'பிப்ரவரி - மார்ச்', 'நிலக்கடலை, சின்ன வெங்காயம், கோதுமை, கடுகு', 'குளிர்ச்சி மற்றும் வறண்ட காலநிலை, மிதமான ஈரப்பதம்', 'நுண் நீர்ப்பாசனம் மற்றும் பொட்டாஷ் உரமிடுதலில் கவனம் செலுத்தவும்.'),
('zaid', 'ta', 'ஜைத் பருவம்', 'மார்ச் - ஏப்ரல்', 'மே - ஜூன்', 'தர்பூசணி, வெள்ளரி, முலாம்பழம், பாகற்காய்', 'வெதுவெதுப்பான மற்றும் வறண்ட, நீண்ட வெயில் நாட்கள்', 'அடிக்கடி லேசான நீர் பாய்ச்சவும், ஈரப்பதத்தை தக்கவைக்க மட்குகளைப் பயன்படுத்தவும்.'),
('summer', 'ta', 'கோடை பருவம்', 'ஏப்ரல் - மே', 'ஜூலை - ஆகஸ்ட்', 'சிறுதானியங்கள், உளுந்து, பாசிப்பயறு, தீவனப் பயிர்கள்', 'கடுமையான வெயில், வறண்ட காலங்கள்', 'ஆழமான வேர் பாசனத்தில் கவனம் செலுத்துங்கள், பயிர்களை காக்க காற்றுத் தடைகளைப் பயன்படுத்துங்கள்.'),

('kharif', 'hi', 'खरीफ मौसम', 'जून - जुलाई', 'सितंबर - अक्टूबर', 'धान, हल्दी, मक्का, कपास', 'गर्म और आर्द्र, उच्च मानसून वर्षा', 'धान के खेतों में पानी बनाए रखें, जल निकासी सुनिश्चित करें।'),
('rabi', 'hi', 'रबी मौसम', 'अक्टूबर - नवंबर', 'फरवरी - मार्च', 'मूंगफली, छोटा प्याज, गेहूं, सरसों', 'ठंडा और शुष्क, मध्यम नमी', 'सूक्ष्म सिंचाई और पोटाश उर्वरक पर ध्यान केंद्रित करें।'),
('zaid', 'hi', 'ज़ायद मौसम', 'मार्च - अप्रैल', 'मई - जून', 'तरबूज, खीरा, खरबूजा, करेला', 'गर्म और शुष्क, लंबे धूप वाले दिन', 'बार-बार हल्की सिंचाई करें, नमी बनाए रखने के लिए मल्चिंग का उपयोग करें।'),
('summer', 'hi', 'ग्रीष्म ऋतु', 'अप्रैल - मई', 'जुलाई - अगस्त', 'बाजरा, उड़ద, मूंग, चारा फसलें', 'तीव्र गर्मी, शुष्क मौसम', 'गहरी जड़ सिंचाई पर ध्यान दें, फसलों की सुरक्षा के लिए विंडब्रेक का उपयोग करें।'),

('kharif', 'te', 'ఖరీఫ్ సీజన్', 'జూన్ - జూలై', 'సెప్టెంబర్ - అక్టోబర్', 'వరి, పసుపు, మొక్కజొన్న, పత్తి', 'వేడి మరియు తేమ, అధిక వర్షపాతం', 'వరి పొలాల్లో నీరు నిలకడగా ఉండేలా చూసుకోండి, డ్రైనేజీ బాగుండాలి.'),
('rabi', 'te', 'రబీ సీజన్', 'అక్టోబర్ - నవంబర్', 'フィబ్రవరి - మార్చి', 'వేరుశనగ, ఉల్లిపాయలు, గోధుమలు, ఆవాలు', 'చల్లని మరియు పొడి వాతావరణం, మధ్యస్థ తేమ', 'సూక్ష్మ నీటి పారుదల మరియు పొటాష్ ఎరువులపై దృష్టి పెట్టండి.'),
('zaid', 'te', 'జైద్ సీజన్', 'మార్చి - ఏప్రిల్', 'మే - జూన్', 'పుచ్చకాయ, దోసకాయ, కర్బూజా, కాకరకాయ', 'వేడి మరియు పొడి, ఎక్కువ ఎండ రోజులు', 'తరచుగా తేలికపాటి నీరు పెట్టండి, తేమను నిలుపుకోవడానికి మల్చింగ్ చేయండి.'),
('summer', 'te', 'వేసవి కాలం', 'ఏప్రిల్ - మే', 'జూలై - ఆగస్టు', 'చిరుధాన్యాలు, మినుములు, పెసలు, మేత పంటలు', 'తీవ్రమైన ఎండలు, పొడి వాతావరణం', 'లోతైన వేరు నీటి పారుదల చేయండి, పంట రక్షణకు గాలి అడ్డంకులు వాడండి.'),

('kharif', 'ml', 'ഖരീഫ് സീസൺ', 'ജൂൺ - ജൂലൈ', 'സെപ്റ്റമ്പർ - ഒക്ടോബർ', 'നെല്ല്, മഞ്ഞൾ, ചോളം, പരുത്തി', 'ചൂടും ഈർപ്പവുമുള്ള കാലാവസ്ഥ, ശക്തമായ കാലവർഷം', 'നെൽപ്പാടങ്ങളിൽ ആവശ്യത്തിന് വെള്ളം നിലനിർത്തുക, അഴുക്കുചാലുകൾ വൃത്തിയാക്കുക.'),
('rabi', 'ml', 'റാബി സീസൺ', 'ഒക്ടോബർ - നവംബർ', 'ഫെബ്രുവരി - മാർച്ച്', 'നിലക്കടല, ചെറിയ ഉള്ളി, ഗോതമ്പ്, കടുക്', 'തണുപ്പും വരണ്ടതുമായ കാലാവസ്ഥ, മിതമായ ഈർപ്പം', 'തുള്ളിനന രീതികളും പൊട്ടാഷ് വളപ്രയോഗവും നടത്തുക.'),
('zaid', 'ml', 'സൈദ് സീസൺ', 'മാർച്ച് - ഏപ്രിൽ', 'മേയ് - ജൂൺ', 'തണ്ണിമത്തൻ, വെള്ളരി, മസ്ക്മെലൺ, കൈപ്പയ്ക്ക', 'ചൂടും വരണ്ടതുമായ കാലാവസ്ഥ, നീണ്ട സണ്ണി ദിവസങ്ങൾ', 'ഇടയ്ക്കിടെ നേരിയ നന നൽകുക, ഈർപ്പം നിലനിർത്താൻ പുതയിടൽ നടത്തുക.'),
('summer', 'ml', 'വേനൽക്കാലം', 'ഏപ്രിൽ - മേയ്', 'ജൂലൈ - ആഗസ്റ്റ്', 'ചെറുധാന്യങ്ങൾ, ഉഴുന്ന്, ചെറുപയർ, തീറ്റപ്പുല്ല്', 'കഠിനമായ ചൂട്, വരൾച്ച', 'തുള്ളിനന രീതി പ്രയോജനപ്പെടുത്തുക, കാറ്റിൽ നിന്ന് സംരക്ഷണം നൽകുക.'),

('kharif', 'kn', 'ಖಾರಿಫ್ ಹಂಗಾಮು', 'ಜೂನ್ - ಜುಲೈ', 'ಸೆಪ್ಟೆಂಬರ್ - ಅಕ್ಟೋಬರ್', 'ಭತ್ತ, ಅರಿಶಿನ, ಜೋಳ, ಹತ್ತಿ', 'ಬಿಸಿ ಮತ್ತು ಆರ್ದ್ರತೆ, ಹೆಚ್ಚಿನ ಮಾನ್ಸೂನ್ ಮಳೆ', 'ಭತ್ತದ ಗದ್ದೆಗಳಲ್ಲಿ ನೀರು ನಿಲ್ಲುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ, ಒಳಚರಂಡಿ ವ್ಯವಸ್ಥೆ ಮಾಡಿ.'),
('rabi', 'kn', 'ರಬಿ ಹಂಗಾಮು', 'ಅಕ್ಟೋಬರ್ - ನವೆಂಬರ್', 'ಫೆಬ್ರವರಿ - ಮಾರ್ಚ್', 'ಕಡಲೆಕಾಯಿ, ಸಣ್ಣ ಈರುಳ್ಳಿ, ಗೋಧಿ, ಸಾಸಿವೆ', 'ತಂಪಾದ ಮತ್ತು ಒಣ ಹವಾಮಾನ, ಮಧ್ಯಮ ತೇವಾಂಶ', 'ಸೂಕ್ಷ್ಮ ನೀರಾವರಿ ಮತ್ತು ಪೊಟ್ಯಾಶ್ ಗೊಬ್ಬರ ಬಳಕೆಗೆ ಒತ್ತು ನೀಡಿ.'),
('zaid', 'kn', 'ಜೈದ್ ಹಂಗಾಮು', 'ಮಾರ್ಚ್ - ಏಪ್ರಿಲ್', 'ಮೇ - ಜೂನ್', 'ಕಲ್ಲಂಗಡಿ, ಸೌತೆಕಾಯಿ, ಕರ್ಬೂಜ, ಹಾಗಲಕಾಯಿ', 'ಬೆಚ್ಚಗಿನ ಮತ್ತು ಒಣ ಹವಾಮಾನ, ದೀರ್ಘ ಬಿಸಿಲಿನ ದಿನಗಳು', 'ಪದೇ ಪದೇ ಹಗುರ ನೀರಾವರಿ ಮಾಡಿ, ತೇವಾಂಶ ಉಳಿಸಲು ಹೊದಿಕೆ ಬಳಸಿ.'),
('summer', 'kn', 'ಬೇಸಿಗೆ ಕಾಲ', 'ಏಪ್ರಿಲ್ - ಮೇ', 'ಜುಲೈ - ಆಗಸ್ಟ್', 'ಸಿರಿಧಾನ್ಯಗಳು, ಉದ್ದು, ಹೆಸರು ಬೇಳೆ, ಮೇವು ಬೆಳೆಗಳು', 'ತೀವ್ರವಾದ ಬಿಸಿಲು, ಒಣ ಹವೆ', 'ಆಳವಾದ ನೀರಾವರಿ ಪದ್ಧತಿ ಅಳವಡಿಸಿ, ಗಾಳಿ ತಡೆಗೋಡೆಗಳನ್ನು ಬಳಸಿ.');
