# OutfitLab — Smart Wardrobe & Outfit Recommendation System

OutfitLab is a full-stack responsive web application built with Node.js, Express.js, PostgreSQL (`pg`), and React + Vite + Tailwind CSS following the MVC architectural pattern.

## Project Information
- **Programme:** B.Sc. (Hons.) Computing — Batch 39 A
- **Institution:** Softwarica College of IT and E-Commerce · Coventry University
- **Repository:** https://github.com/aadharsjbrana101/OutfitLab.git

## Sprint 1 Setup (Backend)
1. Navigate to `backend/` and copy `.env.example` to `.env`.
2. Install dependencies with `npm install`.
3. Run `npm run dev` to start the Express server on port `8000` and initialize PostgreSQL tables.
4. Import `postman/OutfitLab.postman_collection.json` in Postman to test `/api/health` and `/api/clothing`.

## Sprint 2 Setup (Middleware & Frontend)
1. Backend middleware added in `backend/src/middleware/` (`logger.js`, `notFound.js`, `errorHandler.js`).
2. Navigate to `frontend/`, copy `.env.example` to `.env`, and run `npm install`.
3. Run `npm run dev` to launch the React + Vite frontend on `http://localhost:5173`.
4. Available routes: `/`, `/login`, `/register`, `/terms`.

## Sprint 3 Setup (Authentication & Dashboard)
1. Configure `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `backend/.env`.
2. Backend exposes `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, and `/api/auth/me` using HTTP-only JWT cookies and Bearer token support.
3. Frontend `/dashboard` displays the authenticated user's name, role, and `created_at` timestamp.
