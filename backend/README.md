# Student Attendance Backend (Express + MongoDB + JWT)

## Quick Start

```bash
# 1) Install deps
npm install

# 2) Set environment
cp .env.example .env  # edit values if needed

# 3) Seed database (creates demo teacher + 30 students)
npm run seed

# 4) Run dev
npm run dev
```

## Auth
- **POST** `/api/auth/login`  
  Body: `{ "email": "teacher@example.com", "password": "password123" }`  
  Returns: `{ _id, name, email, className, token }`

## Students
- **GET** `/api/students`  
  Header: `Authorization: Bearer <token>`  
  Returns: list of students for the logged-in teacher/class.

## Attendance
- **POST** `/api/attendance`  
  Header: `Authorization: Bearer <token>`  
  Body:
  ```json
  {
    "date": "2025-09-01",
    "records": [
      { "studentId": "<mongoId>", "status": "Present" },
      { "studentId": "<mongoId>", "status": "Absent" }
    ]
  }
  ```

- **GET** `/api/attendance/summary?from=2025-09-01&to=2025-09-30`  
  Header: `Authorization: Bearer <token>`  
  Returns overall, per-student, and per-date stats for charts.

## Notes
- Unique attendance per **date + class + teacher** (upsert).
- Models: Teacher, Student, Attendance.
- Middleware: JWT `protect`.
- Validation: Joi for submit payload.
