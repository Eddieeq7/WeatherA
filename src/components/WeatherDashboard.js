import React, { useState, useEffect } from 'react';
import './WeatherDashboard.css';
import { weatherAPI } from '../config/api';

const WeatherDashboard = ({ weatherData, setWeatherData }) => {
  const [currentCity, setCurrentCity] = useState('London');
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDay, setSelectedDay] = useState(0);
  const [hourlyData, setHourlyData] = useState([]);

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
      
      // Process hourly data for the first day
      if (forecast && forecast.list) {
        const todayHours = forecast.list.slice(0, 8);
        setHourlyData(todayHours);
      }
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

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString([], { 
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDayForecast = (dayIndex) => {
    if (!forecastData || !forecastData.list) return null;
    
    const startIndex = dayIndex * 8;
    const dayData = forecastData.list.slice(startIndex, startIndex + 8);
    
    if (dayData.length === 0) return null;
    
    const temps = dayData.map(item => item.main.temp);
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);
    const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;
    
    return {
      date: formatDate(dayData[0].dt),
      minTemp: Math.round(minTemp),
      maxTemp: Math.round(maxTemp),
      avgTemp: Math.round(avgTemp),
      condition: dayData[0].weather[0].main,
      icon: dayData[0].weather[0].icon,
      description: dayData[0].weather[0].description
    };
  };

  const handleDaySelect = (dayIndex) => {
    setSelectedDay(dayIndex);
    if (forecastData && forecastData.list) {
      const startIndex = dayIndex * 8;
      const dayHours = forecastData.list.slice(startIndex, startIndex + 8);
      setHourlyData(dayHours);
    }
  };

  if (loading) {
    return (
      <div className="weather-dashboard loading">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading weather dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !weatherData || !forecastData) {
    return (
      <div className="weather-dashboard error">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>Dashboard Unavailable</h3>
          <p>Unable to fetch weather data</p>
          <button className="premium-btn" onClick={fetchWeatherData}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="weather-dashboard">
      <div className="dashboard-container">
        {/* Header Section */}
        <div className="dashboard-header">
          <div className="header-content">
            <h2 className="dashboard-title">Weather Dashboard</h2>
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
        </div>

        {/* Current Weather Summary */}
        <div className="current-summary glass-card">
          <div className="summary-content">
            <div className="summary-left">
              <h3 className="summary-location">{weatherData.name}</h3>
              <p className="summary-condition">{weatherData.weather[0].description}</p>
              <div className="summary-temp">
                <span className="temp-value">{Math.round(weatherData.main.temp)}°</span>
                <span className="temp-unit">C</span>
              </div>
            </div>
            <div className="summary-right">
              <img 
                src={getWeatherIcon(weatherData.weather[0].icon)} 
                alt={weatherData.weather[0].description}
                className="summary-icon"
              />
            </div>
          </div>
        </div>

        {/* Daily Forecast Cards */}
        <div className="forecast-section">
          <h3 className="section-title">5-Day Forecast</h3>
          <div className="forecast-cards">
            {[0, 1, 2, 3, 4].map((dayIndex) => {
              const dayForecast = getDayForecast(dayIndex);
              if (!dayForecast) return null;
              
              return (
                <div 
                  key={dayIndex}
                  className={`forecast-card glass-card ${selectedDay === dayIndex ? 'selected' : ''}`}
                  onClick={() => handleDaySelect(dayIndex)}
                >
                  <div className="forecast-date">{dayForecast.date}</div>
                  <div className="forecast-icon">
                    <img 
                      src={getWeatherIcon(dayForecast.icon)} 
                      alt={dayForecast.description}
                      className="forecast-img"
                    />
                  </div>
                  <div className="forecast-temps">
                    <span className="temp-high">{dayForecast.maxTemp}°</span>
                    <span className="temp-low">{dayForecast.minTemp}°</span>
                  </div>
                  <div className="forecast-condition">{dayForecast.condition}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hourly Weather Slider */}
        <div className="hourly-section">
          <h3 className="section-title">Hourly Forecast</h3>
          <div className="hourly-slider">
            <div className="hourly-track">
              {hourlyData.map((hour, index) => (
                <div key={index} className="hourly-item">
                  <div className="hourly-time">{formatTime(hour.dt)}</div>
                  <div className="hourly-icon">
                    <img 
                      src={getWeatherIcon(hour.weather[0].icon)} 
                      alt={hour.weather[0].description}
                      className="hourly-img"
                    />
                  </div>
                  <div className="hourly-temp">{Math.round(hour.main.temp)}°</div>
                  <div className="hourly-condition">{hour.weather[0].main}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weather Alerts */}
        <div className="alerts-section">
          <h3 className="section-title">Weather Alerts</h3>
          <div className="alerts-container">
            <div className="alert-card glass-card">
              <div className="alert-icon">⚠️</div>
              <div className="alert-content">
                <h4>High UV Index</h4>
                <p>UV index is high today. Consider wearing sunscreen and protective clothing.</p>
              </div>
            </div>
            <div className="alert-card glass-card">
              <div className="alert-icon">🌡️</div>
              <div className="alert-content">
                <h4>Temperature Alert</h4>
                <p>Temperature will drop significantly tonight. Dress warmly.</p>
              </div>
            </div>
          </div>
        </div>

        {/* User Settings */}
        <div className="settings-section">
          <h3 className="section-title">Settings</h3>
          <div className="settings-grid">
            <div className="setting-item glass-card">
              <div className="setting-icon">🌡️</div>
              <div className="setting-content">
                <h4>Temperature Unit</h4>
                <div className="setting-toggle">
                  <button className="toggle-btn active">°C</button>
                  <button className="toggle-btn">°F</button>
                </div>
              </div>
            </div>
            
            <div className="setting-item glass-card">
              <div className="setting-icon">🔔</div>
              <div className="setting-content">
                <h4>Notifications</h4>
                <div className="setting-toggle">
                  <button className="toggle-btn active">ON</button>
                  <button className="toggle-btn">OFF</button>
                </div>
              </div>
            </div>
            
            <div className="setting-item glass-card">
              <div className="setting-icon">📍</div>
              <div className="setting-content">
                <h4>Location</h4>
                <p>Auto-detect location</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
