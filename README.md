# OutfitLab — Smart Wardrobe & Outfit Recommendation System

OutfitLab is a full-stack responsive web application built with Node.js, Express.js, PostgreSQL (`pg`), and React + Vite + Tailwind CSS following the MVC architectural pattern.

## Project Information
- **Programme:** B.Sc. (Hons.) Computing — Batch 39 A
- **Institution:** Softwarica College of IT and E-Commerce · Coventry University
- **Repository:** https://github.com/aadharsjbrana101/OutfitLab.git

## Project Folder Structure
```text
OutfitLab/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── config/        # db.js, initDb.js, seedAdmin.js
│       ├── controllers/   # authController, clothingController, categoryController, outfitController, userController
│       ├── middleware/    # authMiddleware (protect & authorize), logger, notFound, errorHandler
│       ├── models/        # userModel, clothingModel, categoryModel, outfitModel
│       ├── routes/        # authRoutes, clothingRoutes, categoryRoutes, outfitRoutes, userRoutes
│       ├── scripts/       # showClothing.js, showUsers.js, resetUsers.js, resetDb.js
│       └── utils/         # AppError, asyncHandler, outfitScorer, token, validator
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── api/           # client, auth, clothing, categories, outfits, users
│       ├── components/    # auth, landing, layout (Navbar, Footer, Layout, AppShell), ui, wardrobe
│       ├── context/       # AuthContext, AuthProvider
│       ├── hooks/         # useAuth, useDebounce
│       ├── pages/         # Home, Login, Register, Terms, Dashboard, Wardrobe, AddClothing, OutfitBuilder, OutfitAnalysis, Profile, AdminOverview, AdminCategories, AdminUsers, Forbidden, NotFound
│       ├── routes/        # GuestRoute, ProtectedRoute, RoleRoute
│       └── utils/         # validators
└── postman/
    └── OutfitLab.postman_collection.json
```

## Sprint Setup & Running Locally
1. **Backend (`backend/`):**
   - Copy `backend/.env.example` to `backend/.env` and configure PostgreSQL credentials, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
   - Run `npm install` then `npm run dev` (starts on `http://localhost:8000` and auto-creates/seeds PostgreSQL tables in `outfitlab_db`).
2. **Frontend (`frontend/`):**
   - Copy `frontend/.env.example` to `frontend/.env`.
   - Run `npm install` then `npm run dev` (starts on `http://localhost:5173`).
3. **RBAC Roles:**
   - **`user`**: Full personal wardrobe CRUD (`/wardrobe`), outfit builder (`/outfit-builder`), 5-factor outfit compatibility analysis (`/analysis`), and profile/dashboard.
   - **`admin`**: All user capabilities plus `/admin` (Platform Overview), `/admin/categories` (Categories CRUD), `/admin/users` (User management, roles, and account status).
4. **Postman Testing:**
   - Import `postman/OutfitLab.postman_collection.json` to test Health, Auth, Clothing CRUD, Outfits & Scoring, Categories RBAC, and Admin Users RBAC endpoints.
