# 📝 Quiz Builder Application


## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** SQLite
- **ORM:** Prisma
- **Tools:** CORS, Dotenv

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4)
- **Icons:** Lucide React
- **HTTP Client:** Fetch API

---

## 🚀 Getting Started

### Prerequisites
Ensure **Node.js (v18 or higher)** is installed on your machine.

The project consists of two parts: `backend` and `frontend`. They must be set up and run separately.

---

### Step 1: Backend Setup (Server)

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment configuration:**
   
   Create a `.env` file in the `backend` folder with the following content:
   ```env
   PORT=4000
   DATABASE_URL="file:./dev.db"
   ```

4. **Initialize the database:**
   
   This creates the SQLite file and tables:
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   ✅ Backend will be running at `http://localhost:4000`

---

### Step 2: Frontend Setup (Client)

1. **Navigate to the frontend directory:**
   
   Open a **new terminal window** (keep the backend running):
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment configuration:**
   
   Create a `.env.local` file in the `frontend` folder:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   ✅ Frontend will be running at `http://localhost:3000`

---

## ✨ Features

### 1. 📊 Dashboard (Home)
- View a list of all available quizzes
- Display question count and creation date for each quiz
- Ability to delete quizzes with confirmation

### 2. ➕ Quiz Creator (`/create`)
- Intuitive interface for building new quizzes
- Dynamic addition and removal of questions
- **Supported Question Types:**
  - **Text Input** — Open-ended answer
  - **True/False** — Boolean selection
  - **Multiple Choice** — Checkbox selection with multiple options

### 3. 🔍 Quiz Details (`/quiz/:id`)
- View the quiz structure in read-only mode
- Visualization of different question types (badges, checkboxes, input fields)
- Clean and organized layout

---

## 📁 Project Structure

```
quiz-builder/
├── backend/                # Express API
│   ├── prisma/            # Database Schema & Migrations
│   ├── src/               # Controllers, Routes, Services
│   └── .env               # Backend Config (⚠️ do not commit)
│
├── frontend/              # Next.js Application
│   ├── src/
│   │   ├── app/          # Pages (App Router)
│   │   ├── components/   # Reusable UI Components
│   │   ├── services/     # API Request Logic
│   │   └── types/        # TypeScript Interfaces
│   └── .env.local         # Frontend Config (⚠️ do not commit)
│
└── README.md              # Documentation
```

---

## 🔒 Security Notes

- **Never commit `.env` or `.env.local` files** to version control
- Add them to `.gitignore`:
  ```gitignore
  # Environment variables
  .env
  .env.local
  ```

---


## 🐛 Troubleshooting

### Backend not connecting to database
```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

### Frontend can't reach API
- Ensure backend is running on port 4000
- Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
- Restart both servers

### Styles not loading
- Ensure `globals.css` is imported in `layout.tsx`
- Clear Next.js cache: `rm -rf .next`
- Restart development server

---

**Happy Coding! 🎉**
