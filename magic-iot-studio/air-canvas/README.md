# Air Canvas

Draw in the air using hand gestures — no touch needed. Your phone camera tracks your hand and turns it into a digital paintbrush.

## Why This Project?

Traditional drawing apps require touchscreens or styluses. After researching gesture-based interfaces, I discovered that MediaPipe Hands can track hand landmarks in real-time using just a camera. **This project proves you don't need touch — your hand is the brush.**

## Features

- **Hand Tracking**: Real-time finger detection using MediaPipe
- **Gesture Control**: Thumb up = draw, thumb down = stop
- **Multiple Colors**: Red, green, blue, yellow, white
- **Brush Size**: Adjustable from 1 to 20px
- **Cloud Save**: Save drawings to Supabase database
- **Gallery View**: View all saved drawings

## How It Works

1. **Camera**: Captures video frame
2. **MediaPipe**: Detects hand landmarks (21 points per hand)
3. **Gesture Logic**: Thumb position determines draw/stop
4. **Canvas**: Draws line from previous index finger position to current
5. **Backend**: Saves drawing image to Supabase (PostgreSQL)

## Tech Stack

- **Hand Tracking**: MediaPipe Hands (Google, open source)
- **Frontend**: HTML + Canvas API
- **Backend**: Node.js + Express
- **Database**: Supabase (PostgreSQL, free tier)

## Setup

### Frontend

Open `frontend/index.html` in your browser (laptop or phone).
- Grant camera permission
- Hold up your hand with index finger visible
- Raise thumb to draw, lower thumb to stop

### Backend

```bash
cd backend
npm install
# set SUPABASE_URL and SUPABASE_KEY environment variables
npm start
```

### Supabase Setup

1. Create free account at supabase.com
2. Create a new project
3. Create a table called `drawings` with columns:
   - `id` (bigint, primary key)
   - `image_data` (text)
   - `title` (text)
   - `created_at` (timestamp)
4. Copy URL and anon key to environment variables

## Architecture

```
Camera                MediaPipe           Canvas              Supabase
  │                       │                  │                    │
  ├── video frame ────────→│                  │                    │
  │                       ├── landmarks ─────→│                    │
  │                       │                  ├── save ───────────→│
  │                       │                  │                    │
  │◄───── display ◄────────│◄───── draw ◄─────│                    │
```

## Gesture Recognition

- **Index Finger Tip (Landmark 8)**: Drawing point
- **Thumb Tip (Landmark 4)**: Toggle draw/stop
- **Logic**: If thumb y-position < middle finger y-position → drawing enabled

## Future Enhancements

- [ ] Multi-color palette (custom colors)
- [ ] Undo/redo functionality
- [ ] Real-time collaboration (multi-user)
- [ ] Export to PNG/SVG
- [ ] Social sharing (Twitter, Instagram)

## Learning Outcomes

- MediaPipe Hands integration
- Canvas API for drawing
- Supabase database operations
- Gesture recognition logic
- Real-time video processing

---

**Draw in the air, create without touch.**
