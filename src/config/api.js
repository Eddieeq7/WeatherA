// API Configuration
export const API_CONFIG = {
  WEATHER_API_KEY: 'd62afdff9632d87ad4a677fbd2d3a0c4',
  WEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5',
  UNITS: 'metric'
};

// Weather API functions
export const weatherAPI = {
  // Get current weather for a city
  getCurrentWeather: async (city) => {
    try {
      const response = await fetch(
        `${API_CONFIG.WEATHER_BASE_URL}/weather?q=${city}&appid=${API_CONFIG.WEATHER_API_KEY}&units=${API_CONFIG.UNITS}`
      );
      
      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching current weather:', error);
      throw error;
    }
  },

  // Get 5-day forecast for a city
  getForecast: async (city) => {
    try {
      const response = await fetch(
        `${API_CONFIG.WEATHER_BASE_URL}/forecast?q=${city}&appid=${API_CONFIG.WEATHER_API_KEY}&units=${API_CONFIG.UNITS}`
      );
      
      if (!response.ok) {
        throw new Error(`Forecast API error: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching forecast:', error);
      throw error;
    }
  },

  // Get weather icon URL
  getWeatherIcon: (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }
};
