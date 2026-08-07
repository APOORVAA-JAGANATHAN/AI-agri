import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { CloudSun, Sun, Wind, Droplets, Compass, Thermometer } from 'lucide-react';
import weatherService from '../services/weatherService';
import Loading from '../components/Loading';

const Weather = () => {
  const { t } = useAuth();
  
  const [weatherList, setWeatherList] = useState([]);
  const [selectedWeather, setSelectedWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await weatherService.getAll();
        if (res.success) {
          setWeatherList(res.weather);
          if (res.weather.length > 0) setSelectedWeather(res.weather[0]);
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchWeather();
  }, []);

  // 7-day weather forecast dummy data for selected district
  const mockForecast = [
    { day: 'Mon', temp: 31, cond: 'Sunny' },
    { day: 'Tue', temp: 32, cond: 'Partly Cloudy' },
    { day: 'Wed', temp: 29, cond: 'Scattered Showers' },
    { day: 'Thu', temp: 30, cond: 'Thunderstorms' },
    { day: 'Fri', temp: 31, cond: 'Sunny' },
    { day: 'Sat', temp: 33, cond: 'Hot' },
    { day: 'Sun', temp: 32, cond: 'Partly Cloudy' }
  ];

  if (loading) return <Loading />;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <CloudSun size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">{t('weather')} Intelligence</h2>
      </div>

      <div className="row g-4">
        {/* District list selector */}
        <div className="col-lg-4">
          <div className="glass-panel p-4 h-100" style={{ maxHeight: '550px', overflowY: 'auto' }}>
            <h5 className="fw-bold mb-3 text-white">Select Tamil Nadu District</h5>
            <div className="d-flex flex-column gap-2">
              {weatherList.map(w => (
                <div 
                  key={w.id} 
                  onClick={() => setSelectedWeather(w)}
                  className={`glass-panel p-3 border-secondary border-opacity-10 cursor-pointer d-flex justify-content-between align-items-center ${selectedWeather && selectedWeather.id === w.id ? 'border-success bg-success bg-opacity-5' : ''}`}
                  style={{ cursor: 'pointer' }}
                >
                  <span className="text-white fw-bold">{w.district}</span>
                  <span className="text-success font-monospace">{w.temp}°C</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed weather view */}
        <div className="col-lg-8">
          {selectedWeather ? (
            <div className="glass-panel p-4 h-100">
              <div className="d-flex justify-content-between align-items-start border-bottom border-secondary border-opacity-10 pb-3 mb-4">
                <div>
                  <h4 className="fw-bold text-white mb-1">{selectedWeather.district} Climate Report</h4>
                  <small className="text-secondary">Refreshed live from met network data.</small>
                </div>
                <div className="d-flex gap-2">
                  {selectedWeather.rain_alert && (
                    <span className="badge bg-warning bg-opacity-10 text-warning border border-warning border-opacity-20 font-monospace">Rain Alert</span>
                  )}
                  {selectedWeather.cyclone_alert && (
                    <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-20 font-monospace">Cyclone Warning</span>
                  )}
                </div>
              </div>

              {/* Main weather parameters grid */}
              <div className="row g-3 mb-4">
                <div className="col-6 col-md-3">
                  <div className="p-3 rounded-4 bg-dark bg-opacity-35 text-center">
                    <Thermometer className="text-warning mb-2 mx-auto" />
                    <span className="text-secondary small d-block">Temperature</span>
                    <span className="text-white fw-bold fs-5">{selectedWeather.temp}°C</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="p-3 rounded-4 bg-dark bg-opacity-35 text-center">
                    <Droplets className="text-success mb-2 mx-auto" />
                    <span className="text-secondary small d-block">Humidity</span>
                    <span className="text-white fw-bold fs-5">{selectedWeather.humidity}%</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="p-3 rounded-4 bg-dark bg-opacity-35 text-center">
                    <Wind className="text-info mb-2 mx-auto" />
                    <span className="text-secondary small d-block">Wind Speed</span>
                    <span className="text-white fw-bold fs-5">{selectedWeather.wind_speed} km/h</span>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="p-3 rounded-4 bg-dark bg-opacity-35 text-center">
                    <Compass className="text-warning mb-2 mx-auto" />
                    <span className="text-secondary small d-block">Rainfall</span>
                    <span className="text-white fw-bold fs-5">{selectedWeather.rainfall} mm</span>
                  </div>
                </div>
              </div>

              {/* Sunrise Sunset info */}
              <div className="p-3 rounded-4 mb-4 bg-dark bg-opacity-20" style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="row text-center">
                  <div className="col-6">
                    <span className="text-secondary small">🌅 Sunrise:</span>
                    <strong className="text-white ms-2">{selectedWeather.sunrise || '06:04 AM'}</strong>
                  </div>
                  <div className="col-6 border-start border-secondary border-opacity-10">
                    <span className="text-secondary small">🌇 Sunset:</span>
                    <strong className="text-white ms-2">{selectedWeather.sunset || '06:38 PM'}</strong>
                  </div>
                </div>
              </div>

              {/* 7-day forecast cards */}
              <h5 className="fw-bold mb-3 text-white">7-Day Meteorological Forecast</h5>
              <div className="d-flex gap-2 overflow-x-auto pb-2">
                {mockForecast.map((f, i) => (
                  <div key={i} className="p-3 rounded-4 text-center glass-panel flex-shrink-0" style={{ minWidth: '100px', background: 'rgba(0,0,0,0.1)' }}>
                    <div className="text-secondary small mb-1">{f.day}</div>
                    <Sun size={20} className="text-warning mb-2 mx-auto" />
                    <div className="text-white fw-bold">{f.temp}°C</div>
                    <div className="text-secondary" style={{ fontSize: '9px' }}>{f.cond}</div>
                  </div>
                ))}
              </div>

            </div>
          ) : (
            <div className="text-center text-secondary py-5">
              Select a Tamil Nadu district to load details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Weather;
