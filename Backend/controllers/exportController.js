const db = require('../config/db');

const createExportOrder = async (req, res) => {
  const { productName, quantity, qualityDetails, destinationCountry, customerDetails } = req.body;
  const farmerId = req.user ? req.user.id : 2;

  try {
    if (!productName || !quantity || !qualityDetails || !destinationCountry || !customerDetails) {
      return res.status(400).json({ success: false, message: 'All export fields are required.' });
    }

    // Insert into mock DB
    const result = await db.query(
      'INSERT INTO export_orders (farmer_id, product_name, quantity, quality_details, destination_country, customer_details) VALUES (?, ?, ?, ?, ?, ?)',
      [farmerId, productName, quantity, qualityDetails, destinationCountry, customerDetails]
    );

    // Call AI Export Assistant simulator to generate recommendations
    const aiRecommendation = {
      demandLevel: 'High (Rising demand in international markets)',
      countrySuggestions: [destinationCountry, 'Singapore', 'Malaysia'],
      expectedProfitPerTon: 3400,
      requiredCertificates: ['Phytosanitary Certificate', 'Certificate of Origin', 'SGS Quality Report'],
      packagingSuggestions: 'Sealed vacuum packs packed inside corrugated fiberboard cartons.',
      shippingSuggestions: 'Dry container ocean freight via Tuticorin Port.'
    };

    // Call AI Logistics Assistant to estimate route/costs
    const aiLogistics = {
      method: 'Ocean Freight (Direct LCL Container)',
      route: 'Thoothukudi VOC Port to Port of Newark, USA',
      costEstimation: 42000,
      deliveryTime: '22 Days'
    };

    // Retrieve tracking details
    const tracking_id = result.tracking_id || `TRK-982103-TN`;

    return res.status(201).json({
      success: true,
      message: 'Export order created and registered successfully.',
      orderId: result.insertId,
      trackingId: tracking_id,
      aiRecommendation,
      aiLogistics
    });
  } catch (err) {
    console.error('Export creation error: ', err);
    return res.status(500).json({ success: false, message: 'Server error registering export order.' });
  }
};

const getExportTracking = async (req, res) => {
  const { trackingId } = req.params;
  try {
    const list = await db.query(
      'SELECT * FROM export_orders WHERE tracking_id = ?',
      [trackingId]
    );
    if (!list || list.length === 0) {
      return res.status(404).json({ success: false, message: 'Export tracking record not found.' });
    }
    return res.json({ success: true, tracking: list[0] });
  } catch (err) {
    console.error('Tracking query error: ', err);
    return res.status(500).json({ success: false, message: 'Server error retrieving parcel tracking info.' });
  }
};

const getAllExportOrders = async (req, res) => {
  try {
    const list = await db.query('SELECT * FROM export_orders');
    return res.json({ success: true, orders: list });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error fetching all export orders.' });
  }
};

module.exports = {
  createExportOrder,
  getExportTracking,
  getAllExportOrders
};
