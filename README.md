# Library Management System

Full-stack LMS with React + Vite + Tailwind frontend and Express + MongoDB backend.

## Features
- JWT auth with role-based protected routes (admin/student)
- Admin: manage books, create/view students, view all borrowed records
- Student: register/login, search books, borrow/return, see own history
- Borrow logic updates available copies and blocks borrowing when unavailable
- i18n using react-i18next (English/Russian) with localStorage persistence
- Basic pagination support in books API

## Run
1. Install dependencies:
   - `npm install`
   - `npm --prefix server install`
2. Configure backend env:
   - Copy `server/.env.example` to `server/.env`
3. Start MongoDB locally.
4. Run both apps:
   - `npm run dev`
5. Frontend: `http://localhost:5173`
6. Backend: `http://localhost:5000`

## API Endpoints
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/books`
- POST `/api/books` (admin)
- PUT `/api/books/:id` (admin)
- DELETE `/api/books/:id` (admin)
- POST `/api/borrow/:bookId`
- POST `/api/return/:bookId`
- GET `/api/borrowed`
- GET `/api/users` (admin)
- POST `/api/users` (admin)
