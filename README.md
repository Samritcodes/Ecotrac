
---

# 🌍 EcoTrack — Gamified Carbon Footprint Tracker

**EcoTrack** is a full-stack sustainability platform that helps users monitor, understand, and reduce their environmental impact through activity tracking, analytics, and gamification.

Instead of simply displaying carbon emissions, EcoTrack encourages long-term eco-friendly habits through streaks, achievements, points, and competitive leaderboards.

---

## ✨ Overview

Everyday activities such as transportation, food consumption, energy usage, and shopping contribute to an individual's carbon footprint.

EcoTrack enables users to:

* Track daily activities
* Calculate carbon emissions using real-world emission factors
* Visualize environmental impact through interactive charts
* Build sustainable habits through streaks and rewards
* Compete with others on a global leaderboard

The goal is to make sustainability measurable, engaging, and rewarding.

---

## 🚀 Key Features

### 🔐 Authentication & Security

* User registration and login
* JWT-based authentication
* Password hashing with bcrypt
* Protected API routes

### 🌱 Carbon Footprint Tracking

* Log activities across multiple categories

  * Transport
  * Food
  * Energy
  * Shopping
* Automatic CO₂ emission calculations
* Real-world emission factor database

### 📊 Analytics Dashboard

* Total emissions overview
* Weekly emission trends
* Category-wise breakdown
* Historical activity tracking

### 🎮 Gamification System

* Eco-points reward system
* Daily streak tracking
* Achievement badges
* Sustainability milestones

### 🏆 Leaderboard

* Compare progress with other users
* Encourage healthy competition
* Promote environmentally conscious behavior

---

## 🖼️ Application Flow

```text
User Activity
      │
      ▼
Carbon Calculation Engine
      │
      ▼
Database Storage
      │
      ▼
Analytics Dashboard
      │
      ├── Trend Charts
      ├── Category Analysis
      ├── Streak Tracking
      └── Leaderboard Ranking
```

---

## 🛠️ Tech Stack

### Frontend

| Technology   | Purpose                      |
| ------------ | ---------------------------- |
| React        | UI Development               |
| Vite         | Fast Development Environment |
| Tailwind CSS | Styling                      |
| Axios        | API Communication            |
| Chart.js     | Data Visualization           |
| Lucide React | Icons                        |

### Backend

| Technology | Purpose             |
| ---------- | ------------------- |
| Node.js    | Runtime Environment |
| Express.js | REST API            |
| MongoDB    | Database            |
| Mongoose   | ODM                 |
| JWT        | Authentication      |
| bcrypt     | Password Security   |

---

## 📂 Project Structure

```bash
EcoTrack/
│
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   └── services/
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   └── utils/
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/your-username/ecotrack.git

cd ecotrack
```

---

### Backend Setup

```bash
cd server

npm install

cp .env.example .env

npm run dev
```

Server runs on:

```text
http://localhost:5000
```

---

### Frontend Setup

```bash
cd client

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🔑 Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_super_secret_key
```

---

## 📡 API Routes

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Activities

```http
POST   /api/activities
GET    /api/activities
GET    /api/activities/stats
DELETE /api/activities/:id
```

### Leaderboard

```http
GET /api/leaderboard
```

---

## 📈 Future Improvements

* Carbon reduction recommendations powered by AI
* Personalized sustainability insights
* Social groups and eco-challenges
* Monthly sustainability reports
* Carbon offset integration
* Mobile application support
* Google OAuth authentication

---

## 🎯 Learning Outcomes

This project demonstrates:

* Full-stack application development
* REST API architecture
* JWT authentication and authorization
* MongoDB data modeling
* Data visualization
* Gamification design principles
* Sustainable technology concepts

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

Feel free to fork the repository, create a feature branch, and submit a pull request.

---

## 📜 License

This project is licensed under the MIT License.

---

### 🌎 Small changes, repeated consistently, create meaningful environmental impact.

**Track smarter. Live greener. Compete sustainably.** ♻️

---
