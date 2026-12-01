# 🚀 AI Sprint Planner

An AI-powered project management tool that helps developers generate structured project plans using Google Gemini AI.

## 📌 Project Overview

AI Sprint Planner simplifies software project planning by generating AI-based project plans from user-provided project details. Users can create, view, edit, and delete projects with data stored in PostgreSQL.

## ✨ Features

- AI-powered project plan generation
- Create new projects
- View saved projects
- Edit project details
- Delete projects
- PostgreSQL database integration
- Backend health check
- Persistent project storage

## 🛠️ Tech Stack

**Frontend**
- React.js
- CSS
- JavaScript

**Backend**
- Python
- FastAPI

**AI Integration**
- Google Gemini API

**Database**
- PostgreSQL
- SQLAlchemy

## 📂 Project Structure

```text
AI-Sprint-Planner/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/mohamed-arshath-j/AI-Sprint-Planner.git
cd AI-Sprint-Planner
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=your_gemini_api_key
DATABASE_URL=your_postgresql_connection_string
```

### 3. Start Backend

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API Documentation:

`http://127.0.0.1:8000/docs`

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔐 Environment Variables

Keep your API keys and database credentials inside `.env`.

Never upload `.env` to GitHub.

## 👨‍💻 Developer

**Mohamed Arshath J**

GitHub: https://github.com/mohamed-arshath-j

---

⭐ Built as a Full Stack AI-powered project using React, FastAPI, Gemini AI and PostgreSQL.
