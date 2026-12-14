# To-Do REST API

A Node.js, Express, and MongoDB REST API for a To-Do List application. The project includes CRUD endpoints, Mongoose persistence, request validation, centralized error handling, and ready-to-run HTTP examples.

## 1. Requirements

Install:
- Node.js 18 or newer
- Visual Studio Code
- MongoDB Atlas account (cloud) or MongoDB Community Server (local)
- REST Client VS Code extension (optional, to run `api.http`) or Postman

## 2. Open the project

1. Extract the ZIP file.
2. Open the extracted `todo-rest-api` folder in VS Code.
3. Open VS Code Terminal: **Terminal → New Terminal**.

## 3. Install packages

Run this command inside the project folder:

```bash
npm install
```

## 4. Configure MongoDB

### Option A: MongoDB Atlas (cloud)

1. Sign in at https://www.mongodb.com/atlas.
2. Create a free shared cluster.
3. In **Database Access**, create a database username and password.
4. In **Network Access**, add your current IP address. For temporary learning/testing only, you may allow `0.0.0.0/0`; restrict this before production.
5. Open **Database → Connect → Drivers** and copy the Node.js connection string.
6. In the project root, make a copy of `.env.example` and name it `.env`.
7. Replace the `MONGODB_URI` value with your Atlas URI. Replace the username, password, and cluster placeholders. URL-encode special characters in the database password.

Example:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://myUser:myPassword@cluster0.xxxxx.mongodb.net/todo_app?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
```

Do not share your `.env` file or commit it to GitHub.

### Option B: Local MongoDB

If MongoDB Community Server is installed and running locally, set:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/todo_app
```

## 5. Run the API

Development mode (automatically restarts after code changes):

```bash
npm run dev
```

Or normal mode:

```bash
npm start
```

If successful, the terminal should show that MongoDB connected and the server is running on port 5000.

Open http://localhost:5000 in a browser. You should see the API health-check response.

## 6. API endpoint guide

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| POST | `/api/tasks` | Create a task | 201 Created |
| GET | `/api/tasks` | Get all tasks | 200 OK |
| GET | `/api/tasks?completed=true` | Filter completed tasks | 200 OK |
| GET | `/api/tasks/:id` | Get one task | 200 OK |
| PUT | `/api/tasks/:id` | Replace/update task fields | 200 OK |
| PATCH | `/api/tasks/:id` | Partially update a task | 200 OK |
| DELETE | `/api/tasks/:id` | Delete a task | 200 OK |

### Create request example

```json
{
  "title": "Study MongoDB",
  "description": "Practice CRUD operations",
  "isCompleted": false,
  "dueDate": "2026-12-20T10:00:00.000Z"
}
```

The `title` is required. `description`, `isCompleted`, and `dueDate` are optional. `isCompleted` defaults to `false`.

### Response and error codes

- `200`: request succeeded.
- `201`: task created.
- `400`: invalid JSON, invalid ID format, or validation failure.
- `404`: task or route not found.
- `500`: unexpected server/database error. The API returns a safe message instead of exposing a stack trace.

MongoDB automatically generates each task's `_id`. Mongoose timestamps automatically create `createdAt` and `updatedAt`.

## 7. Test with the included api.http file

1. Install the **REST Client** extension by Huachao Mao in VS Code.
2. Open `api.http`.
3. Click **Send Request** above a request.
4. Run the CREATE request first.
5. Copy the returned `_id` value.
6. Replace `REPLACE_WITH_TASK_ID` in the `@taskId` line with that ID.
7. Run GET ONE, PUT/PATCH, and DELETE.

You can also import the requests manually into Postman using the endpoint table and sample JSON above.

## 8. Project structure

```text
todo-rest-api/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   └── validateTask.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── utils/
│   │   └── asyncHandler.js
│   └── app.js
├── .env.example
├── .gitignore
├── api.http
├── package.json
├── README.md
└── server.js
```

## 9. Operational walkthrough video (3–5 minutes)

Record your own screen and demonstrate:

1. **Project setup (30–45 sec):** Show the project in VS Code, `.env` configured (hide the password/connection string), and the installed dependencies.
2. **Server and database (30–45 sec):** Run `npm run dev` and show the successful MongoDB connection in the terminal.
3. **Create and read (45–60 sec):** Send POST, show the `201` response and task `_id`; send GET all and GET one.
4. **Filtering and validation (30–45 sec):** Show `?completed=true`, then submit a POST without a title and show `400`.
5. **Update and delete (45–60 sec):** Send PATCH or PUT and show the updated task; DELETE it and show the success response. Optionally GET the same ID again to show `404`.

Do not show your database password or full MongoDB connection string in the recording.

## 10. Before submission

- [ ] `.env` contains a working MongoDB URI.
- [ ] `npm install` completes successfully.
- [ ] `npm run dev` connects to MongoDB.
- [ ] All CRUD endpoints work.
- [ ] Invalid title returns 400.
- [ ] Missing task returns 404.
- [ ] `api.http` requests are tested.
- [ ] Walkthrough video is recorded and included separately if your instructor requires a video file.
