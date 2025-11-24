# HRMS - Human Resource Management System (Assignment Submission)

This repository contains a simple HRMS fullstack project scaffold (Node.js + Express backend, React frontend, PostgreSQL via Sequelize ORM).
It implements organisations, users, employees, teams, many-to-many assignments, authentication (JWT), and logging (audit trail).

## Structure
- backend/: Node.js Express API (Sequelize models)
- frontend/: React app (simple pages + axios)

## Setup (Backend)
1. cd backend
2. cp .env.example .env (edit database credentials & JWT_SECRET)
3. npm install
4. npx sequelize db:migrate (if using migrations) or run the app to sync models
5. npm run dev

## Setup (Frontend)
1. cd frontend
2. npm install
3. npm start

Notes: This scaffold is for assignment submission and contains example routes and models. Adjust env and DB settings as needed.
