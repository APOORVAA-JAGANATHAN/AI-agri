const Weather = require('../models/Weather');

const getWeatherByDistrict = async (req, res) => {
  const { name } = req.params;
  try {
    const data = await Weather.getByDistrict(name);
    if (!data) {
      // Return a default baseline weather if district is not seeded in weather table
      return res.json({
        success: true,
        weather: {
          district: name,
          temp: 30.5,
          humidity: 60.0,
          wind_speed: 12.5,
          rainfall: 0.0,
          uv_index: 8,
          sunrise: '06:02 AM',
          sunset: '06:36 PM',
          rain_alert: null,
          cyclone_alert: null
        }
      });
    }
    return res.json({ success: true, weather: data });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error retrieving weather.' });
  }
};

const getAllWeather = async (req, res) => {
  try {
    const list = await Weather.getAll();
    return res.json({ success: true, weather: list });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error listing weather.' });
  }
};

module.exports = {
  getWeatherByDistrict,
  getAllWeather
};
