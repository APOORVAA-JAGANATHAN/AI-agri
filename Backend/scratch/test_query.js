const Market = require('../models/Market');
const db = require('../config/db');

async function test() {
  console.log('Testing query...');
  const prices = await Market.getPrices({});
  console.log('Prices returned count:', prices.length);
  console.log('Prices returned:', JSON.stringify(prices, null, 2));
}

test();
