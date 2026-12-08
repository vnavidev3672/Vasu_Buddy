# Vasu's Buddy

An emotion-aware AI conversational companion built with **React + Vite**, **Node.js + Express**, **MongoDB**, **FastAPI**, and **Google Gemini**—offering a safe, judgment-free space to talk via text or voice.

## Features
- **Empathetic AI Companion:** Powered by Google Gemini (`GEMINI_API_KEY`) with context-aware, non-judgmental conversation.
- **Emotion & Mood Detection:** Detects user mood (`joy`, `sadness`, `anger`, `fear`, `surprise`, `neutral`) via the FastAPI ML service (with built-in backend fallback).
- **Mood-Reactive Animated UI:** Floating background emotion emojis (`FloatingEmojis`), animated SVG Buddy mascot (`BuddyMascot`), Light/Dark mode toggle, and smooth Framer Motion transitions.
- **Text & Voice Chat:** Type messages or use browser speech-to-text (`Voice`) and text-to-speech (`Listen` / `Voice On`).
- **Memory Controls:** **Clear Chat** clears the screen while keeping conversation memory; **New Chat** permanently deletes saved history to start fresh.
- **Authentication & Privacy:** Sign In / Create Account with `bcrypt` password hashing, HTTP-only JWT cookies, plus dedicated **About** and **Privacy Policy** pages.

## Tech Stack
- **Frontend (`client/`):** React 18, Vite 5, Tailwind CSS, Framer Motion, React Router, Axios
- **Backend (`server/`):** Node.js, Express, Mongoose (MongoDB), JWT, bcrypt, Google Gemini API
- **ML Service (`ml-service/`):** Python, FastAPI, Uvicorn, Pydantic

## Project Structure
```text
Vasu_Buddy/
├─ client/         # React + Vite frontend (pages, components, hooks, assets)
├─ server/         # Node.js / Express API, auth, MongoDB models, Gemini service
├─ ml-service/     # Python FastAPI emotion & safety microservice
├─ docker-compose.yml
└─ .gitignore
```

## Local Setup

### 1. Backend (`server/`)
```bash
cd server
npm install
```
Create `server/.env` (use `server/.env.example` as a template):
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_google_ai_studio_key
ML_SERVICE_URL=http://localhost:8000
```
Start the backend:
```bash
npm run dev
```

### 2. ML Service (`ml-service/`, optional)
```bash
cd ml-service
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

## Disclaimer
Vasu's Buddy is an AI companion for friendly conversation and emotional support—it is **not** a licensed therapist, medical provider, or emergency crisis service.

