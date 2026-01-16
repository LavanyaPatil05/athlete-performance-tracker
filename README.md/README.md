# Athlete Performance Tracker (MVP)

## Overview
Athlete Performance Tracker is a full-stack MVP web application built to help coaches manage athletes, record physical test results, and view a performance-based leaderboard.  
This project was developed as part of the *Peak Athlete technical assessment* to demonstrate problem-solving, system design, and full-stack development skills.

-----------------------------------------------------------------------------------------------------------------
## Features
- Create, view, and manage athletes
- Input physical test results (e.g., sprint, jump)
- Normalize test scores into performance points
- Generate a leaderboard ranked by total performance score
- Clean REST API architecture
- Simple and intuitive UI

-----------------------------------------------------------------------------------------------------------------

## Tech Stack

# Frontend
- Next.js
- React
- Axios

# Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

-----------------------------------------------------------------------------------------------------------------

## System Architecture
- **Frontend** handles UI, form inputs, and API consumption
- **Backend** exposes REST APIs for athletes, scores, and leaderboard computation
- **Database** stores athletes and test scores in a normalized schema
- **Leaderboard** is computed dynamically on the server

-----------------------------------------------------------------------------------------------------------------

## Database Schema

### Athlete
- name (String)
- age (Number)
- sport (String)

### Score
- athleteId (ObjectId)
- testName (String)
- value (Number)
- points (Number)

-----------------------------------------------------------------------------------------------------------------

## Score Normalization Logic
- Sprint-based tests: `points = 1000 / time`
- Other physical tests: `points = value * 10`

(Simple normalization used for MVP purposes)

-----------------------------------------------------------------------------------------------------------------

## API Endpoints

### Athletes
- `GET /api/athletes` – Fetch all athletes
- `POST /api/athletes` – Create athlete
- `PUT /api/athletes/:id` – Update athlete
- `DELETE /api/athletes/:id` – Delete athlete

### Scores
- `POST /api/scores` – Add test score
- `GET /api/scores/:athleteId` – Fetch scores by athlete

### Leaderboard
- `GET /api/leaderboard` – Get ranked leaderboard

---

## How to Run Locally

### Backend
```bash
cd backend
npm install
node server.js
#Backend runs on: http://localhost:5000

### Frontend
```bash
cd frontend
npm install
npm run dev
#Frontend runs on: http://localhost:3000

#Pages

-- /athletes – Add and view athletes

-- /scores – Input test scores

-- /leaderboard – View ranked leaderboard

#Notes

--This project is an MVP focused on clarity and functionality

--Role-based access and advanced analytics can be added in future iterations

--UI is kept minimal intentionally to emphasize core logic