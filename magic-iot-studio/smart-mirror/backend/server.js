const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// openweather api (get free key at openweathermap.org)
const WEATHER_API_KEY = process.env.WEATHER_API_KEY || 'demo';

// weather endpoint
app.get('/api/weather', async (req, res) => {
  try {
    const city = req.query.city || 'New Delhi';
    
    if (WEATHER_API_KEY === 'demo') {
      // simulated data
      const conditions = ['Sunny', 'Partly Cloudy', 'Rainy', 'Cloudy'];
      const temp = Math.floor(Math.random() * 15) + 20;
      res.json({
        city,
        temp,
        condition: conditions[Math.floor(Math.random() * conditions.length)],
        humidity: Math.floor(Math.random() * 30) + 50
      });
    } else {
      // real weather data
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
      );
      res.json({
        city: response.data.name,
        temp: response.data.main.temp,
        condition: response.data.weather[0].main,
        humidity: response.data.main.humidity
      });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});

// widgets endpoint
app.get('/api/widgets', (req, res) => {
  res.json({
    emails: Math.floor(Math.random() * 10),
    events: Math.floor(Math.random() * 5),
    notifications: Math.floor(Math.random() * 3)
  });
});

// health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`smart mirror backend running on port ${PORT}`);
});
