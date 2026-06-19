# EcoTrack — Carbon Footprint Tracker with Gamification

A full-stack carbon footprint tracker built with React, Tailwind CSS, Chart.js, Node.js, Express, and MongoDB.

## Features
- User authentication (register/login with JWT)
- Log activities across transport, food, energy, and shopping
- Real-world carbon emission factors for accurate calculations
- Points system — earn more points for lower-carbon choices
- Daily streak tracking
- Badges and achievements
- Weekly trend chart and category breakdown chart
- Leaderboard

## Setup

### Backend
```bash
cd server
npm install
cp .env.example .env
npm run dev
```
Runs on http://localhost:5000

### Frontend
```bash
cd client
npm install
npm run dev
```
Runs on http://localhost:5173

## Tech Stack
- Frontend: React, Vite, Tailwind CSS, Chart.js, Lucide icons, Axios
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

### Activities
- POST /api/activities — log new activity
- GET /api/activities?days=30 — get recent activities
- GET /api/activities/stats — dashboard stats
- DELETE /api/activities/:id

### Leaderboard
- GET /api/leaderboard
