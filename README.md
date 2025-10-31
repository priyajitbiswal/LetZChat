# LetZChat

### A Real-Time Chat Application - Project Report

---

## Table of Contents

1. [Project Aim](#project-aim)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [System Architecture](#system-architecture)
5. [Database Design](#database-design)
6. [Project Directory Structure](#project-directory-structure)
7. [Installation and Setup](#installation-and-setup)
8. [Running the Application](#running-the-application)
9. [Environment Configuration](#environment-configuration)
10. [API Endpoints](#api-endpoints)

---

## Project Aim

**LetZChat** is a modern, lightweight real-time messaging application designed to facilitate seamless one-on-one communication between users. The primary objective of this project is to demonstrate the integration of modern web technologies including React, Vite, Express.js, and Supabase to build a full-stack chat application with authentication, message persistence, and real-time-like updates.

The project serves as a comprehensive demonstration of:

- Frontend development using React with modern tooling (Vite)
- Backend API development with Express.js
- Database management and authentication with Supabase
- Client-server communication patterns
- User authentication and session management
- Real-time-like messaging using polling (with potential for WebSocket upgrades)

---

## Features

### Core Functionality

- **User Authentication**

  - User registration with name, email, and password
  - Secure login system
  - Session persistence using localStorage

- **Messaging System**

  - One-on-one private messaging
  - Real-time-like message updates (polling-based)
  - Message history persistence
  - Timestamp tracking for each message
  - Date dividers for improved readability

- **User Interface**
  - Clean and intuitive chat interface
  - Avatar generation based on user names
  - Responsive message bubbles (sent/received styling)
  - Navigation between home and chat screens
  - User list display on home page

### Technical Features

- SPA (Single Page Application) architecture
- RESTful API endpoints
- Supabase integration for backend services
- CORS-enabled server for cross-origin requests
- Hot Module Replacement (HMR) for development

---

## Technology Stack

### Frontend

| Technology                | Version | Purpose                   |
| ------------------------- | ------- | ------------------------- |
| **React**                 | ^19.2.0 | UI component library      |
| **Vite**                  | ^7.1.7  | Build tool and dev server |
| **React Router DOM**      | ^7.9.4  | Client-side routing       |
| **Axios**                 | ^1.13.1 | HTTP client for API calls |
| **React Icons**           | ^5.5.0  | Icon library              |
| **@supabase/supabase-js** | ^2.77.0 | Supabase client SDK       |

### Backend (Express Server)

| Technology                | Version    | Purpose                         |
| ------------------------- | ---------- | ------------------------------- |
| **Express**               | ^5.1.0     | Web application framework       |
| **Node.js**               | ES Modules | Runtime environment             |
| **CORS**                  | ^2.8.5     | Cross-Origin Resource Sharing   |
| **dotenv**                | ^17.2.3    | Environment variable management |
| **jsonwebtoken**          | ^9.0.2     | JWT authentication              |
| **@supabase/supabase-js** | ^2.77.0    | Supabase server SDK             |

### Database & Backend Services

- **Supabase** - PostgreSQL database with built-in authentication
- **PostgreSQL** - Relational database (via Supabase)

### Development Tools

- **ESLint** - Code linting and quality assurance
- **Nodemon** - Auto-restart for server development

---

## System Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Browser                        │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │            React Application (Vite)                    │ │
│  │                                                          │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │ │
│  │  │  Login   │  │ Register │  │   Home   │  │  Chat  │ │ │
│  │  │  Page    │  │   Page   │  │   Page   │  │  Page  │ │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └────────┘ │ │
│  │                                                          │ │
│  │              ┌──────────────────────┐                   │ │
│  │              │  Supabase Client     │                   │ │
│  │              │  (Authentication &   │                   │ │
│  │              │   Database Access)   │                   │ │
│  │              └──────────────────────┘                   │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           │
                           │ HTTP/HTTPS
                           │
          ┌────────────────┴────────────────┐
          │                                  │
          ▼                                  ▼
┌──────────────────────┐         ┌─────────────────────┐
│   Express Server     │         │     Supabase        │
│   (Port 3000)        │         │   Cloud Platform    │
│                      │         │                     │
│  • /login            │◄────────┤  • PostgreSQL DB    │
│  • /register         │         │  • Authentication   │
│  • /users            │         │  • Storage          │
│                      │         │  • Real-time APIs   │
└──────────────────────┘         └─────────────────────┘
```

### Data Flow

1. **Authentication Flow**

   - User submits credentials via Login/Register page
   - Request sent to Express server (`/login` or `/register`)
   - Server queries Supabase database to validate/create user
   - On success, user data stored in localStorage
   - User redirected to Home page

2. **Messaging Flow**

   - User selects a contact from Home page
   - Chat page component loads
   - Messages fetched from Supabase `chat` table
   - Polling mechanism (1-second interval) continuously checks for new messages
   - New messages inserted directly to Supabase via client SDK
   - UI updates automatically on message receipt

3. **Session Management**
   - User data persisted in browser localStorage
   - Session validated on each protected route access
   - No server-side session management (stateless)

---

## Database Design

### Database Tables

#### 1. `users` Table

Stores registered user information.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**Fields:**

- `id` - Unique identifier (UUID)
- `name` - User's display name
- `email` - User's email (unique constraint)
- `password` - User's password (stored as plain text - **security concern**)
- `created_at` - Account creation timestamp

#### 2. `chat` Table

Stores all chat messages exchanged between users.

```sql
CREATE TABLE chat (
  id BIGSERIAL PRIMARY KEY,
  sender_id UUID NOT NULL REFERENCES users(id),
  receiver_id UUID NOT NULL REFERENCES users(id),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

**Fields:**

- `id` - Auto-incrementing message ID
- `sender_id` - Foreign key to users table (message sender)
- `receiver_id` - Foreign key to users table (message recipient)
- `message` - Message content (text)
- `created_at` - Message timestamp

**Indexes (Recommended):**

```sql
CREATE INDEX idx_chat_sender_receiver ON chat(sender_id, receiver_id);
CREATE INDEX idx_chat_created_at ON chat(created_at);
```

### Database Relationships

- One-to-Many: `users` → `chat` (as sender)
- One-to-Many: `users` → `chat` (as receiver)

---

## Project Directory Structure

```
ChatApp/
│
├── public/                      # Static assets
│
├── server/                      # Express backend server
│   ├── index.js                 # Server entry point and API routes
│   ├── package.json             # Server dependencies
│   └── .env                     # Server environment variables (gitignored)
│
├── src/                         # React frontend source
│   ├── assets/                  # Images, icons, static files
│   ├── pages/                   # Page components
│   │   ├── Chat.jsx             # Chat interface page
│   │   ├── Home.jsx             # User list / home page
│   │   ├── Login.jsx            # Login page
│   │   └── Register.jsx         # Registration page
│   │
│   ├── App.css                  # Application-level styles
│   ├── App.jsx                  # Root component and routing
│   ├── index.css                # Global styles
│   ├── main.jsx                 # Application entry point
│   └── supabaseClient.js        # Supabase client configuration
│
├── .gitignore                   # Git ignore rules
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML template
├── package.json                 # Frontend dependencies and scripts
├── README.md                    # Project documentation (this file)
└── vite.config.js               # Vite configuration
```

### Key Files and Their Purposes

| File                    | Purpose                                           |
| ----------------------- | ------------------------------------------------- |
| `src/main.jsx`          | Application entry point - mounts React app to DOM |
| `src/App.jsx`           | Defines application routes and layout             |
| `src/supabaseClient.js` | Initializes and exports Supabase client instance  |
| `server/index.js`       | Express server with authentication endpoints      |
| `vite.config.js`        | Vite build tool configuration                     |
| `eslint.config.js`      | Code quality and linting rules                    |

---

## Installation and Setup

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Supabase Account** (for database and authentication)
- **Git** (for cloning the repository)

### Step 1: Clone the Repository

```cmd
git clone https://github.com/priyajitbiswal/LetZChat.git
cd LetZChat
```

### Step 2: Install Frontend Dependencies

```cmd
npm install
```

### Step 3: Install Server Dependencies

```cmd
cd server
npm install
cd ..
```

### Step 4: Configure Supabase

1. Create a new project on [Supabase](https://supabase.com/)
2. Create the required tables using the SQL schema provided in [Database Design](#database-design)
3. Note down your project URL and anon/public key

### Step 5: Set Up Environment Variables

**Frontend (.env or .env.local)**

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_anon_key
```

**Backend (server/.env)**

```env
PORT=3000
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_service_role_key
JWT_SECRET=your_jwt_secret_key
```

⚠️ **Important:** Never commit `.env` files to version control. Ensure `.env` is listed in `.gitignore`.

---

## Running the Application

### Development Mode

#### Option 1: Run Frontend and Backend Separately

**Terminal 1 - Frontend (Vite Dev Server):**

```cmd
npm run dev
```

Access the application at `http://localhost:5173`

**Terminal 2 - Backend (Express Server):**

```cmd
cd server
npm run server
```

Server runs on `http://localhost:3000`

#### Option 2: Concurrent Execution (if configured)

```cmd
npm run dev:all
```

### Production Build

#### Build Frontend

```cmd
npm run build
```

Production files will be generated in the `dist/` folder.

#### Preview Production Build

```cmd
npm run preview
```

#### Deploy Backend

```cmd
cd server
node index.js
```

---

## Environment Configuration

### Frontend Environment Variables (Vite)

Vite requires environment variables to be prefixed with `VITE_`.

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Access in code:**

```javascript
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_KEY;
```

### Backend Environment Variables (Node.js)

```env
PORT=3000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_service_role_key
JWT_SECRET=super_secret_jwt_key_123
```

**Access in code:**

```javascript
import { config } from "dotenv";
config();

const port = process.env.PORT || 3000;
```

---

## API Endpoints

### Base URL

```
http://localhost:3000
```

### Endpoints

#### 1. Health Check

```http
GET /
```

**Response:**

```
LetZChat Server Running...
```

#### 2. Get All Users

```http
GET /users
```

**Response:**

```json
[
  {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2025-10-31T12:00:00Z"
  }
]
```

#### 3. User Login

```http
POST /login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "id": "user-uuid",
  "name": "User Name",
  "email": "user@example.com"
}
```

**Error Responses:**

- `400` - Incorrect Password / No user Found
- `500` - Server error

#### 4. User Registration

```http
POST /register
Content-Type: application/json

{
  "name": "New User",
  "email": "newuser@example.com",
  "password": "securepassword"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "User registered"
}
```

**Error Responses:**

- `400` - User Exists
- `500` - Server error

---

## Testing and Quality Assurance

### Linting

```cmd
npm run lint
```

ESLint is configured with React-specific rules. Configuration file: `eslint.config.js`

### Testing (Planned)

Currently, no automated tests are implemented.

**Recommended Testing Strategy:**

1. **Unit Tests** - Jest + React Testing Library
   - Test individual components
   - Test utility functions
2. **Integration Tests** - Supertest for API

   - Test API endpoints
   - Test database interactions

3. **E2E Tests** - Cypress or Playwright
   - Test complete user flows
   - Login → Chat → Send Message

**Example Test Setup:**

```cmd
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

---

## Known Limitations

1. **Message Polling**

   - Uses 1-second polling instead of WebSocket/real-time updates
   - Higher bandwidth usage and latency

2. **No Message Encryption**

   - Messages stored and transmitted in plain text
   - No end-to-end encryption

3. **Single-Device Sessions**

   - No multi-device session synchronization
   - localStorage-based session management

4. **Limited Error Handling**

   - Basic error messages
   - No retry mechanisms for failed requests

5. **No File Sharing**

   - Text-only messaging
   - No support for images, videos, or documents

6. **No Group Chats**

   - Only one-on-one conversations supported

7. **No Read Receipts/Typing Indicators**
   - No real-time status updates

---

## Future Enhancements

### High Priority

1. **Real-Time Communication**

   - Migrate from polling to Supabase Realtime subscriptions
   - Implement WebSocket connections for instant updates

2. **Security Improvements**

   - Password hashing (bcrypt)
   - Environment variable migration
   - JWT-based authentication
   - HTTPS enforcement

3. **Testing Suite**
   - Unit tests for components
   - Integration tests for API
   - E2E test coverage
   - CI/CD pipeline (GitHub Actions)

### Medium Priority

4. **Enhanced Features**

   - Group chat functionality
   - Media sharing (images, files)
   - Message reactions/emojis
   - Message deletion and editing
   - Read receipts and typing indicators

5. **UI/UX Improvements**
   - Dark mode toggle
   - Message search functionality
   - User profiles and avatars
   - Online/offline status
   - Push notifications

### Low Priority

6. **Performance Optimization**

   - Message pagination/infinite scroll
   - Image lazy loading
   - Code splitting and lazy component loading
   - Service worker for offline support

7. **Deployment & DevOps**
   - Docker containerization
   - Production deployment guide
   - Monitoring and logging (e.g., Sentry)
   - Database backup strategy

---

## Contributors

**Project:** LetZChat  
**Repository:** [github.com/priyajitbiswal/LetZChat](https://github.com/priyajitbiswal/LetZChat)  
**Team Members:**

- Priyajit Biswal ([@priyajitbiswal](https://github.com/priyajitbiswal))
- Srri Hari T R ([@srrihari](https://github.com/srrihari))

### Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

This project is open source and available for educational purposes.

---

## Acknowledgments

- [React](https://react.dev/) - UI library
- [Vite](https://vite.dev/) - Build tool
- [Supabase](https://supabase.com/) - Backend platform
- [Express](https://expressjs.com/) - Web framework

---

**Last Updated:** October 31, 2025  
**Version:** 1.0.0
