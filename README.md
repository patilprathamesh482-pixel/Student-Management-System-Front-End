# Student Management Frontend

React frontend for managing students/employees with create, list, global search, pagination, view, edit, and delete actions.

## Tech Stack
- React 18
- Axios
- Bootstrap 5
- SweetAlert2

## Prerequisites
- Node.js 18+
- npm
- Backend API running at `http://localhost:5000`

## Setup
1. Install dependencies:
```bash
npm install
```
2. Start the app:
```bash
npm start
```
3. Open:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

## Current Features
- Create student from a toggle form (`Create Student` button)
- Global search using backend `search` query param
- Pagination with:
  - Page buttons
  - Page index (`Page X of Y`)
  - Per-page selector (`10`, `50`, `100`)
  - Total count display
- Fixed-height scrollable table
- UUID-aware table column layout
- Row actions:
  - View student details (modal)
  - Edit student details (modal)
  - Delete student (confirmation dialog)
- API error handling with SweetAlert messages (example: `Email already exists`)
- Input limits:
  - `name`: max 50 chars
  - `email`: max 50 chars
  - `parentName`: max 50 chars
- Empty state message: `No employees`

## API Integration
Configured in `src/api/studentApi.js` with base URL:
- `http://localhost:5000`

Endpoints used:
- `GET /students?page={page}&limit={limit}&search={search}`
- `GET /students/{id}`
- `POST /students`
- `PUT /students/{id}`
- `DELETE /students/{id}`

Expected list response shape:
```json
{
  "data": [ ... ],
  "meta": {
    "totalPages": 1,
    "totalCount": 0
  }
}
```

## Important UI Files
- `src/components/StudentList.js` - main page logic
- `src/components/StudentForm.js` - create form
- `src/components/EditStudentModal.js` - edit modal
- `src/components/ViewStudentModal.js` - view modal
- `src/components/Pagination.js` - pagination buttons/index
- `src/api/studentApi.js` - API client and endpoints

## Notes
- Table first column is labeled `UUID` and supports long UUID values.
- Pagination/search are server-driven; ensure backend supports `page`, `limit`, and `search`.
