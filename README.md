Full-Stack Task Management System (Intern Assignment)
A secure, scalable RESTful API built with Node.js and Express, featuring a React dashboard for task management. This project demonstrates JWT authentication, middleware implementation, and database relationships.

🚀 Features
Authentication: Secure Login/Register with JWT and Bcrypt password hashing.

RBAC: Role-Based Access Control (Admin/User permissions).

Secondary Entity: Full CRUD for "Tasks" linked directly to authenticated users.

Supportive UI: Modern React dashboard built with Vite and Axios.

Security: Protected routes using custom middleware.

🛠️ Tech Stack
Backend: Node.js, Express.js, MongoDB (Mongoose)

Frontend: React.js, Vite, Axios

Utilities: JWT, Bcrypt, Dotenv, CORS

🚦 Setup & Execution
1. Prerequisites
Node.js (v18+)

MongoDB Atlas account (or local MongoDB)

2. Installation
Bash
# Clone the repository
git clone <your-repo-url>

# Setup Backend
cd backend
npm install

# Setup Frontend
cd dashboard
npm install
3. Environment Configuration
Create a .env file in the /backend root directory:

Code snippet
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
4. Running the App
Start Backend (Terminal 1):

Bash
cd backend
npm run dev
Start Frontend (Terminal 2):

Bash
cd backend/dashboard
npm run dev
📈 Scalability & System Design
Stateless Auth: Uses JWT to allow horizontal scaling across multiple server instances without session affinity issues.

Database Optimization: Implemented Mongoose schemas with timestamps and user-task references for efficient querying.

Future Improvements: - Integration of Redis for caching frequently accessed tasks.

Implementation of API Rate Limiting to prevent DDoS attacks.

Dockerization for consistent deployment environments.

📬 Submission Details
Developer: Indu Addula

Role: Backend Developer Intern (Task)

Email: addulaindu@gmail.com
