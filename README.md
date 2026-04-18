# Campus Connect

A college portal for students, faculty, and admin built with the MERN stack. Students can view and register for events, join clubs, read announcements and circulars, and participate in the forum. Faculty can create events and post announcements. Admin can manage users and assign roles.

## Tech Stack

- Frontend: React, Vite, Axios
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Auth: JWT, bcrypt


## Setup

**Prerequisites:** Node.js and MongoDB installed locally.

Install all dependencies from the root folder:

```bash
npm run install:all
```

**Backend** — create `backend/.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/campus_connect
JWT_SECRET=your_secret_here
CORS_ORIGIN=http://localhost:5173
```

Seed test data:

```bash
cd backend
npm run seed
```

Test accounts after seeding:

| Email | Password | Role |
|---|---|---|
| admin@campus.edu | Admin@123 | Admin |
| faculty@campus.edu | Faculty@123 | Faculty |
| student@campus.edu | Student@123 | Student |

**Frontend** — create `frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

Run both together from the root folder:

```bash
npm run dev
```

Frontend opens at http://localhost:5173, backend runs at http://localhost:5000.
