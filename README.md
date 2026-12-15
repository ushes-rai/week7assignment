# Collaborative To-Do List Application

A single-folder full-stack To-Do List application built with **Node.js**, **Express**, **MongoDB (Mongoose)**, and a simple **HTML/CSS/JavaScript** frontend served directly by Express.

## Folder Structure
```text
todo-app/
├── config/
│   └── db.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── routes/
│   └── taskRoutes.js
├── .env
├── .env.example
├── .gitignore
├── DATABASE_SETUP.md
├── package.json
├── README.md
├── server.js
└── todo-list-api.postman_collection.json
```

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017/todo_db` (or update `.env` with your MongoDB Atlas connection string).
3. Start the server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5000` in your browser to use the app, or import `todo-list-api.postman_collection.json` into Postman to test all REST API endpoints.
