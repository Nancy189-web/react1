# Wings Cafe Inventory System

This is a simple web-based stock inventory system for Wings Cafe.
It uses a React frontend and an Express backend with JSON files as the database.

## Contents
- `backend/` - Express API that stores data in JSON files
- `frontend/` - React (Vite) frontend

## Quick start

### Backend
1. Open a terminal, go to `backend/`
2. Run `npm install`
3. Run `npm start`
   - Backend will run on http://localhost:5000

### Frontend
1. Open a terminal, go to `frontend/`
2. Run `npm install`
3. Run `npm run dev`
   - Frontend will run on http://localhost:3000

## Notes
- The backend stores data in `backend/data/*.json`. These are editable.
- Low-stock threshold is 5 units (used in dashboard).
- Push to GitHub and host on services like Render (backend) and Vercel (frontend) for submission.

