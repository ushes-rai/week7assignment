# Database Setup & Configuration Guide

This application uses **MongoDB** with **Mongoose** for persistent task storage.

## 1. Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB Community Server** (with **MongoDB Compass**) OR a free **MongoDB Atlas** cloud cluster
- **Postman** (for testing endpoints using `Todo_API.postman_collection.json`)

## 2. Environment Variables
1. Open the `.env` file in the root `todo-app` folder (or copy `.env.example` to `.env`):
   - **Local MongoDB:**
     ```env
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/todo_db
     ```
   - **MongoDB Atlas (Cloud):**
     ```env
     PORT=5000
     MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/todo_db?retryWrites=true&w=majority
     ```

## 3. Running the Application
```bash
npm install
npm run dev
```
Expected terminal output:
```text
Server running on http://localhost:5000
MongoDB connected successfully
```

## 4. Verifying Database Persistence
1. Open **MongoDB Compass** and connect to `mongodb://127.0.0.1:27017`.
2. Add a task using the web page at `http://localhost:5000` or via `POST http://localhost:5000/api/tasks` in Postman.
3. Click **Refresh** in MongoDB Compass and open `todo_db` -> `tasks` to verify that the document is saved with automatic `createdAt` and `updatedAt` timestamps.
