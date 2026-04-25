# Student API

Simple Student Management REST API using Node.js, Express, and MongoDB.

## Requirement Summary

This application supports full CRUD operations for student records with the following fields:
- `name` (string)
- `age` (number)
- `city` (string)

The API validates incoming requests and returns clear errors when required fields are missing or invalid.

## Architecture

- `server.js` - Express app, MongoDB connection, and global error handling
- `models/student.js` - Mongoose schema and model
- `controllers/studentController.js` - database operations for each endpoint
- `routes/studentRoutes.js` - REST endpoints and validation middleware
- `middlewares/validateStudent.js` - request validation for POST, PUT, and ID format

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment example:
   ```powershell
   copy .env.example .env
   ```
3. Update `.env` if needed.
4. Start the server:
   ```bash
   npm start
   ```

## How the request flow works

1. Client sends a request to `http://localhost:3000/students`.
2. Express parses JSON body with `express.json()`.
3. Route middleware validates the request:
   - `validateStudentCreation` for `POST /students`
   - `validateStudentUpdate` for `PUT /students/:id`
   - `validateObjectId` for routes using `:id`
4. Controller performs the database action with Mongoose.
5. Server returns JSON success or error response.

## Endpoints

Base URL: `http://localhost:3000`

### 1) Health check
`GET /`

Response example:
```json
{ "message": "Student API is running" }
```

### 2) Create student
`POST /students`

Body example:
```json
{
  "name": "Alice",
  "age": 21,
  "city": "London"
}
```

Success response:
```json
{
  "_id": "...",
  "name": "Alice",
  "age": 21,
  "city": "London",
  "createdAt": "...",
  "updatedAt": "..."
}
```

### 3) Get all students
`GET /students`

### 4) Get student by ID
`GET /students/:id`

### 5) Update student by ID
`PUT /students/:id`

Body example:
```json
{
  "city": "Madrid"
}
```

### 6) Delete student by ID
`DELETE /students/:id`

## Validation behavior

- `POST /students` requires `name`, `age`, and `city`
- `PUT /students/:id` accepts one or more of `name`, `age`, `city`
- invalid IDs return `400` with a clear error message
- missing or invalid fields return `400`

## Example curl commands

```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","age":21,"city":"London"}'

curl http://localhost:3000/students

curl http://localhost:3000/students/<student-id>

curl -X PUT http://localhost:3000/students/<student-id> \
  -H "Content-Type: application/json" \
  -d '{"city":"Berlin"}'

curl -X DELETE http://localhost:3000/students/<student-id>
```

## Postman collection

Import `student-api.postman_collection.json` into Postman and set the variable:
- `baseUrl` = `http://localhost:3000`

## Quick test script

Use `student-api-curl-tests.sh` to run the health check, create a record, and fetch all students.
