# WeatherAI - Modern Weather Application 🌤️

A sleek, AI-powered weather application built with React.js featuring glass-morphism design, real-time weather data, and smooth animations.

## ✨ Features

### 🎨 **Modern Design**
- **Glass-morphism UI**: Translucent cards with backdrop blur effects
- **Smooth Animations**: Cubic-bezier transitions and hover effects
- **Responsive Design**: Perfect on desktop, tablet, and mobile
- **Dynamic Backgrounds**: Temperature-based color schemes
- **Premium Typography**: Clean Inter font with thin weights

### 📱 **Three Main Screens**

#### 1. **Current Weather** 🌡️
- Large animated temperature gauge
- Real-time weather conditions
- Dynamic background colors based on temperature
- Smooth temperature value animations
- Weather details (humidity, wind, pressure, feels like)

#### 2. **Weather Dashboard** 📊
- 5-day forecast cards with hover effects
- Hourly weather slider
- Current weather summary
- Weather alerts and notifications
- User settings (temperature units, notifications)

#### 3. **Detailed Forecast** 🔍
- 6 circular gauges for weather metrics
- Sunrise/sunset times with golden hour info
- Interactive notification scheduler
- Advanced settings (precision mode, auto-refresh)
- Real-time weather data visualization

### 🌐 **Real-Time Data**
- **OpenWeatherMap API**: Live weather data for any city
- **Weather Icons**: High-quality weather condition icons
- **5-Day Forecast**: Detailed weather predictions
- **Hourly Updates**: Real-time weather changes
- **Error Handling**: Graceful fallbacks and loading states

## 🚀 **Getting Started**

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weatherapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🛠️ **API Configuration**

The app uses OpenWeatherMap API for real-time weather data. The API key is already configured in `src/config/api.js`:

```javascript
export const API_CONFIG = {
  WEATHER_API_KEY: 'd62afdff9632d87ad4a677fbd2d3a0c4',
  WEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5',
  UNITS: 'metric'
};
```

## 📁 **Project Structure**

```
src/
├── components/
│   ├── CurrentWeather.js      # Main weather display screen
│   ├── CurrentWeather.css
│   ├── WeatherDashboard.js    # Dashboard with forecasts
│   ├── WeatherDashboard.css
│   ├── DetailedForecast.js    # Detailed metrics screen
│   └── DetailedForecast.css
├── config/
│   └── api.js                 # API configuration
├── App.js                     # Main application component
├── App.css                    # Global styles
├── index.js                   # React entry point
└── index.css                  # Base styles
```

## 🎨 **Design System**

### **Color Palette**
- **Primary**: Deep space gradients (#0f0f23, #1a1a2e, #16213e)
- **Accent**: Blue gradients (#64b5f6, #42a5f5, #2196f3)
- **Temperature Colors**: Dynamic based on weather conditions
- **Glass Effects**: rgba(255, 255, 255, 0.08) with backdrop blur

### **Typography**
- **Font Family**: Inter, -apple-system, BlinkMacSystemFont
- **Weights**: 200 (thin), 300 (light), 400 (regular), 500 (medium)
- **Sizes**: Responsive scaling from 0.85rem to 4rem

### **Animations**
- **Transitions**: cubic-bezier(0.4, 0, 0.2, 1)
- **Duration**: 0.3s to 1.5s depending on complexity
- **Effects**: Hover lifts, shimmer effects, smooth color transitions

## 📱 **Responsive Breakpoints**

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: 480px to 767px
- **Small Mobile**: Below 480px

## 🔧 **Available Scripts**

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Check code quality
- `npm run lint:fix` - Fix linting issues

## 🌟 **Key Features**

### **Performance**
- Optimized animations with requestAnimationFrame
- Efficient state management
- Lazy loading of weather data
- Smooth 60fps animations

### **User Experience**
- Touch-friendly interface
- Intuitive navigation
- Loading states and error handling
- Accessibility considerations

### **Modern Technologies**
- React 18 with hooks
- CSS3 with advanced features
- Modern JavaScript (ES6+)
- Responsive design principles

## 🎯 **Future Enhancements**

- [ ] Weather maps integration
- [ ] Push notifications
- [ ] Offline support
- [ ] Multiple language support
- [ ] Weather widgets
- [ ] Social sharing features

## 📄 **License**

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 **Support**

For support or questions, please open an issue in the repository.

---

**Built with ❤️ using React.js and modern web technologies**

