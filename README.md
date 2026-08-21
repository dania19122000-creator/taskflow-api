TaskFlow API
Description
REST and GraphQL API for task management with real-time WebSocket notifications.

Tech Stack
NestJS

Prisma

PostgreSQL

JWT Authentication

GraphQL

Socket.IO

Docker

Installation and Setup
1. Clone repository
bash
git clone https://github.com/your-username/taskflow-api.git
cd taskflow-api
2. Install dependencies
bash
npm install
3. Start PostgreSQL with Docker
bash
docker-compose up -d
4. Configure environment variables
Create .env file in root directory:

env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/nest_todo"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=3000
5. Run Prisma migrations
bash
npx prisma migrate dev --name init
npx prisma generate
6. Start application
bash
npm run start:dev
Server runs on http://localhost:3000

API Endpoints
REST
Method	Endpoint	Description
POST	/auth/register	User registration
POST	/auth/login	Login (returns JWT)
GET	/auth/profile	Get user profile
POST	/tasks	Create task
GET	/tasks	Get all tasks
GET	/tasks/:id	Get task by ID
PATCH	/tasks/:id	Update task
DELETE	/tasks/:id	Delete task
GraphQL
Playground available at http://localhost:3000/graphql

Query example:

graphql
query {
  tasks {
    id
    title
    status
  }
}
Mutation example:

graphql
mutation {
  createTask(input: { title: "New task", description: "description" }) {
    id
    title
  }
}
WebSocket (Socket.IO)
Connect:

javascript
const socket = io('http://localhost:3000', {
  query: { userId: 1 }
});

socket.on('taskCreated', (task) => {
  console.log('Task created:', task);
});

socket.on('taskUpdated', (task) => {
  console.log('Task updated:', task);
});

socket.on('taskDeleted', (task) => {
  console.log('Task deleted:', task);
});
Database Schema
User
id — Int

email — String (unique)

password — String (hashed)

role — USER | ADMIN

createdAt — DateTime

updatedAt — DateTime

Task
id — Int

title — String

description — String

status — PENDING | IN_PROGRESS | DONE

userId — Int (foreign key)

createdAt — DateTime

updatedAt — DateTime

completedAt — DateTime (nullable)

Features
User registration and login

JWT authentication

Task CRUD operations (user-scoped)

Pagination and filtering

Search by title

Sorting

GraphQL API

WebSocket notifications for create/update/delete

Docker and PostgreSQL

Future Improvements
Redis caching

Refresh tokens

E2E tests

Swagger documentation

Admin panel

File uploads

Email notifications

