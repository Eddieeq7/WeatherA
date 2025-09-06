import React, { useState } from 'react';
import './App.css';
import CurrentWeather from './components/CurrentWeather';
import WeatherDashboard from './components/WeatherDashboard';
import DetailedForecast from './components/DetailedForecast';

function App() {
  const [activeScreen, setActiveScreen] = useState('current');
  const [weatherData, setWeatherData] = useState(null);

  const screens = {
    current: <CurrentWeather weatherData={weatherData} setWeatherData={setWeatherData} />,
    dashboard: <WeatherDashboard weatherData={weatherData} setWeatherData={setWeatherData} />,
    detailed: <DetailedForecast weatherData={weatherData} setWeatherData={setWeatherData} />
  };

  return (
    <div 
      className="weather-app"
      style={{
        backgroundImage: 'url(/images/image1.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="app-container">
        <header className="app-header">
          <div className="header-content">
            <h1 className="app-title">WeatherAI</h1>
            <div className="header-subtitle">Intelligent Weather Experience</div>
          </div>
          <nav className="screen-nav">
            <button 
              className={`nav-item ${activeScreen === 'current' ? 'active' : ''}`}
              onClick={() => setActiveScreen('current')}
            >
              <span className="nav-icon">🌡️</span>
              <span className="nav-label">Current</span>
            </button>
            <button 
              className={`nav-item ${activeScreen === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveScreen('dashboard')}
            >
              <span className="nav-icon">📊</span>
              <span className="nav-label">Dashboard</span>
            </button>
            <button 
              className={`nav-item ${activeScreen === 'detailed' ? 'active' : ''}`}
              onClick={() => setActiveScreen('detailed')}
            >
              <span className="nav-icon">🔍</span>
              <span className="nav-label">Details</span>
            </button>
          </nav>
        </header>
        
        <main className="app-main">
          <div className="screen-container">
            {screens[activeScreen]}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

