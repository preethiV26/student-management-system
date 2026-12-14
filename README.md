# Student Management System

A full stack web application to manage student records, built with **React.js, Node.js, Express.js and MySQL**.

## Features

- Dashboard with live student statistics
- Register, view, edit and delete students (full CRUD)
- Search by name, email or roll number, filter by department
- Server-side pagination
- Form validation on both the client and the server
- Soft delete (records are hidden, not removed from the database)
- Secure backend: environment variables, parameterized SQL queries, Helmet, CORS

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router, CSS |
| Backend | Node.js, Express.js, express-validator |
| Database | MySQL (mysql2 connection pool) |

## Project Structure

```
student-management-system/
├── backend/     Express REST API + MySQL
└── frontend/    React app
```

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/preethiV26/student-management-system.git
cd student-management-system
```

### 2. Backend

```bash
cd backend
npm install
```

Create a `.env` file from `.env.example` and add your MySQL details:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=student_db
```

Create the database and table by running `backend/database/schema.sql` in MySQL Workbench, then:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | List students (search, filter, sort, pagination) |
| GET | `/api/students/:id` | Get a student by ID |
| POST | `/api/students` | Register a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Soft delete a student |

## Live Demo

Coming soon.

## Author

**Preethi V** | [GitHub](https://github.com/preethiV26)