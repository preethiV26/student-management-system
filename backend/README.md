# Student Management REST API

A RESTful API to manage student records, built with **Node.js, Express.js and MySQL**.

## Features

- Create, read, update and delete (CRUD) students
- Soft delete (records are hidden, not removed from the database)
- Search, filter, sort and pagination
- Input validation with express-validator
- Centralized error handling with proper HTTP status codes
- Secure setup: environment variables, parameterized SQL queries, Helmet, CORS
- MySQL connection pooling

## Tech Stack

Node.js, Express.js, MySQL (mysql2), express-validator, dotenv, helmet, cors, morgan, nodemon

## Project Structure

```
student-management-api/
├── database/
│   └── schema.sql
├── src/
│   ├── config/db.js
│   ├── controllers/studentController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── studentValidator.js
│   ├── models/studentModel.js
│   ├── routes/studentRoutes.js
│   └── app.js
├── .env.example
├── package.json
└── server.js
```

## Setup

1. Clone the repository
   ```bash
   git clone https://github.com/preethiV26/student-management-api.git
   cd student-management-api
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Create a `.env` file from the example and add your MySQL password
   ```bash
   cp .env.example .env
   ```
4. Create the database and table by running `database/schema.sql` in MySQL Workbench or:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
5. Start the server
   ```bash
   npm run dev
   ```

The API runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/api/students` | Register a new student |
| GET | `/api/students` | List students (search, filter, sort, pagination) |
| GET | `/api/students/:id` | Get a student by ID |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Soft delete a student |

### Query parameters for `GET /api/students`

| Param | Example | Description |
|---|---|---|
| `search` | `search=div` | Search by name, email or roll number |
| `department` | `department=CSE` | Filter by department |
| `year` | `year=3` | Filter by year |
| `status` | `status=active` | Filter by status |
| `sortBy` | `sortBy=cgpa` | Sort by id, name, cgpa, year, department, created_at |
| `order` | `order=desc` | `asc` or `desc` |
| `page` | `page=1` | Page number |
| `limit` | `limit=10` | Items per page (max 100) |

Example: `GET /api/students?department=CSE&sortBy=cgpa&order=desc&page=1&limit=5`

## Sample Request

`POST /api/students`

```json
{
  "roll_number": "CS002",
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "phone": "9876500001",
  "department": "ECE",
  "year": 2,
  "cgpa": 8.2,
  "dob": "2005-03-14"
}
```

## Sample Response

```json
{
  "success": true,
  "message": "Student created successfully",
  "data": { "id": 2 }
}
```

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Student created |
| 400 | Validation failed / invalid JSON |
| 404 | Student or route not found |
| 409 | Duplicate roll number or email |
| 500 | Server error |

## Author

**Preethi V** | [GitHub](https://github.com/preethiV26)