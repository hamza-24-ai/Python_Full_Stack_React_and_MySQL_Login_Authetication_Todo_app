# 🗂️ TaskFlow — Full Stack Todo App

> A full stack Todo application built with **React + Flask + MySQL** with JWT Authentication and secure password hashing.

---

## ✨ Features

- ✅ User Register & Login with **JWT Authentication**
- ✅ **Protected Routes** — Dashboard is inaccessible without login
- ✅ Todo **Create, Read, Update, Delete** (Full CRUD)
- ✅ Todo **Complete / Incomplete** toggle with strikethrough UI
- ✅ **Inline Edit** — edit directly inside the card
- ✅ **Secure Password Hashing** — passwords stored using `werkzeug` `pbkdf2:sha256` hashing (never plain text)
- ✅ **Toast Notifications** — feedback on every action
- ✅ **AOS Animations** on Login & Signup pages
- ✅ Sticky form layout with scrollable todo list

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router v7 |
| Backend | Flask, Flask-JWT-Extended, Flask-SQLAlchemy, Flask-Migrate |
| Database | MySQL |
| Auth | JWT (JSON Web Tokens) |
| Password Security | Werkzeug `generate_password_hash` / `check_password_hash` |
| Animations | AOS (Animate on Scroll) |
| Notifications | React Hot Toast |

---

## 📁 Project Structure

```
todo_with_PFRT/
├── backend/
│   ├── app.py               # Flask app entry point
│   ├── config.py            # Database & JWT config
│   ├── models.py            # User & Todo database models
│   ├── routes.py            # All API endpoints
│   ├── requirements.txt     # Python dependencies
│   └── venv/                # Virtual environment
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Todocard.jsx
    │   │   ├── Todoform.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── Authcontext.jsx   # Global auth state
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   └── Dashboard.jsx
    │   ├── services/
    │   │   └── api.js            # All Flask API calls
    │   └── main.jsx
    ├── package.json
    └── index.html
```

---

## 🔐 Security — Password Hashing

User passwords are **never stored as plain text** in the database.

When a user registers, the password is hashed using **Werkzeug's PBKDF2-SHA256** algorithm:

```python
# Storing password — hashed before saving
user.set_password("mypassword123")
# Stored in DB as: pbkdf2:sha256:600000$abc123...

# Verifying password on login
user.check_password("mypassword123")  # returns True or False
```

Even if someone gains access to the database, they cannot read the original passwords.

---

## ⚙️ Prerequisites

Make sure the following are installed on your machine:

- [Python 3.10+](https://www.python.org/downloads/)
- [Node.js 18+](https://nodejs.org/)
- [MySQL 8.0+](https://dev.mysql.com/downloads/installer/)

---

## 🗄️ MySQL Setup

**Step 1 — Login to MySQL:**
```bash
mysql -u root -p
```

**Step 2 — Create the database:**
```sql
CREATE DATABASE todo_db;
```

**Step 3 — Verify:**
```sql
SHOW DATABASES;
```

**Step 4 — Update your password in `backend/config.py`:**
```python
SQLALCHEMY_DATABASE_URI = "mysql+pymysql://root:YOUR_PASSWORD@localhost/todo_db"
```
Replace `YOUR_PASSWORD` with your actual MySQL root password.

---

## 🚀 Backend Setup

**Step 1 — Navigate to backend folder:**
```bash
cd backend
```

**Step 2 — Create virtual environment:**
```bash
python -m venv venv
```

**Step 3 — Activate virtual environment:**

Windows:
```bash
venv\Scripts\activate
```

Mac / Linux:
```bash
source venv/bin/activate
```

**Step 4 — Install dependencies:**
```bash
pip install -r requirements.txt
```

**Step 5 — Create database tables:**
```bash
flask db init
flask db migrate -m "initial migration"
flask db upgrade
```

**Step 6 — Run Flask:**
```bash
flask run
```

Flask will run on `http://localhost:5000`

---

## 💻 Frontend Setup

**Step 1 — Navigate to frontend folder:**
```bash
cd frontend
```

**Step 2 — Install dependencies:**
```bash
npm install
```

**Step 3 — Run React:**
```bash
npm run dev
```

React will run on `http://localhost:5173`

---

## ▶️ Running the App

Both servers must run simultaneously — open **2 terminals**:

**Terminal 1 — Backend:**
```bash
cd backend
venv\Scripts\activate
flask run
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Then open your browser at: **`http://localhost:5173`**

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:-------------:|
| POST | `/register` | Register new user | ❌ |
| POST | `/login` | Login and get JWT token | ❌ |
| GET | `/todos` | Fetch all todos | ✅ |
| POST | `/todos` | Create new todo | ✅ |
| PUT | `/todos/:id` | Update a todo | ✅ |
| DELETE | `/todos/:id` | Delete a todo | ✅ |

> All protected routes require `Authorization: Bearer <token>` header.

---

## 👨‍💻 Author

Made with ❤️ by **Hamza**
