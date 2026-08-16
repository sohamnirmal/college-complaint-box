# College Complaint Box

A full-stack web application that allows college students to raise complaints and HODs to respond. Built with React, Node.js, Express, and MongoDB.

## Features

- **Student Portal**: Raise complaints (anonymous or named), like/dislike, view HOD replies
- **HOD Portal**: View department-specific complaints, reply publicly or privately
- **Security Question Auth**: Forgot password flow using security questions (no OTP)
- **Anonymous Posting**: Students can post anonymously while HODs can still reply privately

## Tech Stack

| Layer     | Technology                      |
|-----------|---------------------------------|
| Frontend  | React 18 + Vite + Tailwind CSS |
| Backend   | Node.js + Express              |
| Database  | MongoDB + Mongoose             |
| Auth      | JWT + bcryptjs                 |

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone and Setup Backend

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm run dev
```

The server starts on `http://localhost:5000`.

### 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

The client starts on `http://localhost:3000` and proxies API requests to the backend.

### 3. Environment Variables

Create `server/.env`:

```
MONGO_URI=mongodb://localhost:27017/complaint-box
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
```

## Project Structure

```
college-complaint-box/
├── server/                  # Express API
│   ├── config/db.js         # MongoDB connection
│   ├── models/              # Mongoose schemas
│   │   ├── User.js
│   │   └── Complaint.js
│   ├── middleware/auth.js   # JWT + role guards
│   ├── routes/              # API routes
│   │   ├── auth.js          # Register, Login, Forgot Password
│   │   └── complaints.js   # CRUD, Like/Dislike, Reply
│   └── server.js            # Entry point
├── client/                  # React SPA
│   └── src/
│       ├── api/axios.js     # Axios with auth interceptor
│       ├── context/         # AuthContext (JWT state)
│       ├── components/      # Navbar, Footer, Cards, Forms
│       └── pages/           # Landing, Register, Login, Dashboards
└── README.md
```

## API Endpoints

### Auth (`/api/auth`)
| Method | Route                        | Description              |
|--------|------------------------------|--------------------------|
| POST   | `/register`                  | Register student or HOD  |
| POST   | `/login`                     | Login (returns JWT)      |
| GET    | `/security-question/:id`     | Get security question    |
| POST   | `/forgot-password`           | Reset password           |

### Complaints (`/api/complaints`)
| Method | Route                        | Description              |
|--------|------------------------------|--------------------------|
| GET    | `/`                          | All complaints (feed)    |
| GET    | `/department/:dept`          | Department complaints    |
| GET    | `/my-replies`                | Student's private replies|
| POST   | `/`                          | Raise a complaint        |
| PUT    | `/:id/like`                  | Toggle like              |
| PUT    | `/:id/dislike`               | Toggle dislike           |
| POST   | `/:id/reply`                 | HOD reply (pub/private)  |

## Design System

- **Background**: White `#FFFFFF`
- **Headers/Cards**: Navy Blue `#1e3a5f`
- **Accents**: Blue `#2563eb`
- **Action Buttons**: Red `#dc2626`
