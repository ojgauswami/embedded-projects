# Smart Mirror

A fullscreen smart mirror that displays time, weather, and widgets — running on your phone as a portable mirror display.

## Why This Project?

Traditional smart mirrors require expensive hardware (two-way mirrors, LED displays, Raspberry Pi). After researching hardware alternatives, I realized that a modern smartphone screen in fullscreen mode can serve the same purpose. **This project proves you don't need custom hardware — your phone is the mirror.**

## Features

- **Real-time Clock**: Large, beautiful time display
- **Weather**: Current temperature and conditions (OpenWeather API)
- **Widgets**: Emails, events, battery, room temperature
- **Fullscreen Mode**: Designed for phone display
- **Dark Mode**: Optimized for mirror reflection

## Tech Stack

- **Frontend**: HTML + CSS + JavaScript
- **Backend**: Node.js + Express
- **Weather API**: OpenWeather (free tier)
- **Display**: Phone in fullscreen mode

## Setup

### Backend

```bash
cd backend
npm install
# set WEATHER_API_KEY environment variable (get free key from openweathermap.org)
npm start
```

### Frontend

Open `frontend/index.html` in your browser on your phone.
- Press F11 or use browser menu to enter fullscreen
- For best results, use a dark wallpaper background

## Architecture

```
Phone (Mirror)          Backend API           OpenWeather
     │                      │                       │
     ├── request weather ──→│                       │
     │                      ├── fetch ─────────────→│
     │                      │◄───── data ───────────│
     │◄───── weather ───────│                       │
```

## Widget Data Sources

| Widget | Data Source | Integration |
|---|---|---|
| Emails | Gmail API | To be added |
| Events | Google Calendar API | To be added |
| Battery | Navigator Battery API | Built-in |
| Room Temp | IoT Sensor | Simulated |

## Future Enhancements

- [ ] Real Gmail integration
- [ ] Google Calendar events
- [ ] Voice commands (Web Speech API)
- [ ] Custom widget marketplace
- [ ] Face recognition for user profiles

## Learning Outcomes

- Responsive design for fullscreen mobile
- API integration (OpenWeather)
- Browser Battery API
- CSS backdrop-filter for glassmorphism

---

**Your phone is now a smart mirror.**
