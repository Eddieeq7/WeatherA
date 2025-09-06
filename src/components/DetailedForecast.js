import React, { useState, useEffect } from 'react';
import './DetailedForecast.css';
import { weatherAPI } from '../config/api';

const DetailedForecast = ({ weatherData, setWeatherData }) => {
  const [currentCity, setCurrentCity] = useState('London');
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notifications, setNotifications] = useState([
    { id: 1, time: '07:00', enabled: true, type: 'sunrise' },
    { id: 2, time: '18:00', enabled: true, type: 'sunset' },
    { id: 3, time: '12:00', enabled: false, type: 'weather' }
  ]);

  useEffect(() => {
    fetchWeatherData();
  }, [currentCity]);

  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [current, forecast] = await Promise.all([
        weatherAPI.getCurrentWeather(currentCity),
        weatherAPI.getForecast(currentCity)
      ]);
      
      setWeatherData(current);
      setForecastData(forecast);
    } catch (error) {
      setError('Failed to fetch weather data');
      console.error('Weather fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const getSunriseSunset = () => {
    if (!weatherData || !weatherData.sys) return { sunrise: '06:30', sunset: '18:30' };
    
    const sunrise = new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    const sunset = new Date(weatherData.sys.sunset * 1000).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    
    return { sunrise, sunset };
  };

  const toggleNotification = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, enabled: !notif.enabled } : notif
    ));
  };

  const CircularGauge = ({ value, max, label, unit, color = '#64b5f6', size = 120 }) => {
    const percentage = (value / max) * 100;
    const circumference = 2 * Math.PI * (size / 2 - 10);
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="circular-gauge" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="gauge-svg">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 10}
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="8"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 10}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            className="gauge-progress"
          />
        </svg>
        <div className="gauge-content">
          <div className="gauge-value" style={{ color }}>
            {value}{unit}
          </div>
          <div className="gauge-label">{label}</div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="detailed-forecast loading">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading detailed forecast...</p>
        </div>
      </div>
    );
  }

  if (error || !weatherData) {
    return (
      <div className="detailed-forecast error">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>Detailed Forecast Unavailable</h3>
          <p>Unable to fetch weather data</p>
          <button className="premium-btn" onClick={fetchWeatherData}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const { sunrise, sunset } = getSunriseSunset();
  const windSpeed = weatherData.wind?.speed || 0;
  const humidity = weatherData.main.humidity;
  const pressure = weatherData.main.pressure;
  const visibility = weatherData.visibility ? weatherData.visibility / 1000 : 10; // Convert to km

  return (
    <div className="detailed-forecast">
      <div className="forecast-container">
        {/* Header */}
        <div className="forecast-header">
          <h2 className="forecast-title">Detailed Forecast</h2>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search city..."
              value={currentCity}
              onChange={(e) => setCurrentCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && fetchWeatherData()}
              className="city-search"
            />
            <button 
              onClick={fetchWeatherData}
              className="search-btn"
              disabled={loading}
            >
              🔍
            </button>
          </div>
        </div>

        {/* Weather Gauges Grid */}
        <div className="gauges-section">
          <h3 className="section-title">Weather Metrics</h3>
          <div className="gauges-grid">
            <div className="gauge-card glass-card">
              <CircularGauge 
                value={Math.round(weatherData.main.temp)} 
                max={40} 
                label="Temperature" 
                unit="°C" 
                color="#64b5f6"
                size={140}
              />
            </div>
            
            <div className="gauge-card glass-card">
              <CircularGauge 
                value={humidity} 
                max={100} 
                label="Humidity" 
                unit="%" 
                color="#4caf50"
                size={140}
              />
            </div>
            
            <div className="gauge-card glass-card">
              <CircularGauge 
                value={Math.round(windSpeed)} 
                max={20} 
                label="Wind Speed" 
                unit=" m/s" 
                color="#ff9800"
                size={140}
              />
            </div>
            
            <div className="gauge-card glass-card">
              <CircularGauge 
                value={Math.round(pressure)} 
                max={1100} 
                label="Pressure" 
                unit=" hPa" 
                color="#9c27b0"
                size={140}
              />
            </div>
            
            <div className="gauge-card glass-card">
              <CircularGauge 
                value={Math.round(visibility)} 
                max={20} 
                label="Visibility" 
                unit=" km" 
                color="#00bcd4"
                size={140}
              />
            </div>
            
            <div className="gauge-card glass-card">
              <CircularGauge 
                value={Math.round(weatherData.main.feels_like)} 
                max={40} 
                label="Feels Like" 
                unit="°C" 
                color="#f44336"
                size={140}
              />
            </div>
          </div>
        </div>

        {/* Sunrise/Sunset Section */}
        <div className="sun-section">
          <h3 className="section-title">Sun Times</h3>
          <div className="sun-cards">
            <div className="sun-card glass-card">
              <div className="sun-icon">🌅</div>
              <div className="sun-content">
                <h4>Sunrise</h4>
                <div className="sun-time">{sunrise}</div>
                <p>Golden hour begins</p>
              </div>
            </div>
            
            <div className="sun-card glass-card">
              <div className="sun-icon">🌇</div>
              <div className="sun-content">
                <h4>Sunset</h4>
                <div className="sun-time">{sunset}</div>
                <p>Golden hour ends</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Scheduler */}
        <div className="scheduler-section">
          <h3 className="section-title">Notification Scheduler</h3>
          <div className="scheduler-container">
            <div className="scheduler-header">
              <h4>Weather Alerts</h4>
              <p>Manage your weather notifications</p>
            </div>
            
            <div className="notifications-list">
              {notifications.map((notification) => (
                <div key={notification.id} className="notification-item glass-card">
                  <div className="notification-content">
                    <div className="notification-icon">
                      {notification.type === 'sunrise' ? '🌅' : 
                       notification.type === 'sunset' ? '🌇' : '🌤️'}
                    </div>
                    <div className="notification-details">
                      <h5>{notification.type.charAt(0).toUpperCase() + notification.type.slice(1)} Alert</h5>
                      <p>Scheduled for {notification.time}</p>
                    </div>
                  </div>
                  <div className="notification-toggle">
                    <button 
                      className={`toggle-switch ${notification.enabled ? 'active' : ''}`}
                      onClick={() => toggleNotification(notification.id)}
                    >
                      <div className="toggle-handle"></div>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="scheduler-actions">
              <button className="premium-btn">Add New Alert</button>
              <button className="premium-btn secondary">Sync with Calendar</button>
            </div>
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="advanced-settings">
          <h3 className="section-title">Advanced Settings</h3>
          <div className="settings-grid">
            <div className="setting-card glass-card">
              <div className="setting-icon">🎯</div>
              <div className="setting-content">
                <h4>Precision Mode</h4>
                <p>High accuracy weather data</p>
                <div className="setting-toggle">
                  <button className="toggle-btn active">ON</button>
                  <button className="toggle-btn">OFF</button>
                </div>
              </div>
            </div>
            
            <div className="setting-card glass-card">
              <div className="setting-icon">🔄</div>
              <div className="setting-content">
                <h4>Auto Refresh</h4>
                <p>Update every 15 minutes</p>
                <div className="setting-toggle">
                  <button className="toggle-btn active">ON</button>
                  <button className="toggle-btn">OFF</button>
                </div>
              </div>
            </div>
            
            <div className="setting-card glass-card">
              <div className="setting-icon">📱</div>
              <div className="setting-content">
                <h4>Widget Mode</h4>
                <p>Minimal interface</p>
                <div className="setting-toggle">
                  <button className="toggle-btn">ON</button>
                  <button className="toggle-btn active">OFF</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedForecast;
