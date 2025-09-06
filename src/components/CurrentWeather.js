import React, { useState, useEffect } from 'react';
import './CurrentWeather.css';
import { weatherAPI } from '../config/api';

const CurrentWeather = ({ weatherData, setWeatherData }) => {
  const [currentCity, setCurrentCity] = useState('London');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [animatedTemp, setAnimatedTemp] = useState(0);

  useEffect(() => {
    fetchWeatherData();
  }, [currentCity]);

  useEffect(() => {
    if (weatherData) {
      animateTemperature(weatherData.main.temp);
    }
  }, [weatherData]);

  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await weatherAPI.getCurrentWeather(currentCity);
      setWeatherData(data);
    } catch (error) {
      setError('Failed to fetch weather data');
      console.error('Weather fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const animateTemperature = (targetTemp) => {
    const startTemp = animatedTemp;
    const duration = 1500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentTemp = startTemp + (targetTemp - startTemp) * easeOutCubic;
      
      setAnimatedTemp(Math.round(currentTemp * 10) / 10);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  };

  const getTemperatureColor = (temp) => {
    if (temp < 0) return '#64b5f6'; // Blue
    if (temp < 10) return '#42a5f5'; // Light Blue
    if (temp < 20) return '#66bb6a'; // Green
    if (temp < 30) return '#ffa726'; // Orange
    return '#ef5350'; // Red
  };

  const getBackgroundGradient = (temp) => {
    if (temp < 0) return 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
    if (temp < 10) return 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)';
    if (temp < 20) return 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)';
    if (temp < 30) return 'linear-gradient(135deg, #e67e22 0%, #f39c12 100%)';
    return 'linear-gradient(135deg, #c0392b 0%, #e74c3c 100%)';
  };

  if (loading) {
    return (
      <div className="current-weather loading">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error || !weatherData) {
    return (
      <div className="current-weather error">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>Weather Unavailable</h3>
          <p>Unable to fetch weather data</p>
          <button className="premium-btn" onClick={fetchWeatherData}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const { main, weather, name, sys } = weatherData;
  const currentWeather = weather[0];

  return (
    <div 
      className="current-weather"
      style={{
        background: `${getBackgroundGradient(main.temp)}, url(/images/image1.png)`,
        backgroundSize: 'cover, cover',
        backgroundPosition: 'center, center',
        backgroundRepeat: 'no-repeat, no-repeat',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="weather-container">
        {/* Search Section */}
        <div className="search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search city..."
              value={currentCity}
              onChange={(e) => setCurrentCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && fetchWeatherData()}
              className="city-input"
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

        {/* Main Weather Display */}
        <div className="weather-main">
          <div className="location-info">
            <h2 className="city-name">{name}</h2>
            <p className="country">{sys.country}</p>
            <p className="weather-description">{currentWeather.description}</p>
          </div>

          <div className="temperature-gauge">
            <div className="gauge-container">
              <div className="gauge-circle">
                <div className="gauge-inner">
                  <div className="temperature-display">
                    <span 
                      className="temp-value"
                      style={{ color: getTemperatureColor(main.temp) }}
                    >
                      {animatedTemp}°
                    </span>
                    <span className="temp-unit">C</span>
                  </div>
                  <div className="weather-icon-large">
                    <img 
                      src={getWeatherIcon(currentWeather.icon)} 
                      alt={currentWeather.description}
                      className="weather-img-large"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="weather-details">
            <div className="detail-grid">
              <div className="detail-item">
                <div className="detail-icon">🌡️</div>
                <div className="detail-content">
                  <span className="detail-label">Feels Like</span>
                  <span className="detail-value">{Math.round(main.feels_like)}°C</span>
                </div>
              </div>
              
              <div className="detail-item">
                <div className="detail-icon">💧</div>
                <div className="detail-content">
                  <span className="detail-label">Humidity</span>
                  <span className="detail-value">{main.humidity}%</span>
                </div>
              </div>
              
              <div className="detail-item">
                <div className="detail-icon">🌬️</div>
                <div className="detail-content">
                  <span className="detail-label">Wind</span>
                  <span className="detail-value">{weatherData.wind?.speed || 0} m/s</span>
                </div>
              </div>
              
              <div className="detail-item">
                <div className="detail-icon">📊</div>
                <div className="detail-content">
                  <span className="detail-label">Pressure</span>
                  <span className="detail-value">{main.pressure} hPa</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
