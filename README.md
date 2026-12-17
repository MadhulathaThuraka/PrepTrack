# PrepTrack – Placement Preparation & Progress Tracking Platform

PrepTrack is a full-stack web application designed to help students organize their placement preparation, track their progress, and stay consistent with their coding and interview practice.

## 🚀 Features

- **User Authentication** – Secure signup and login using JWT authentication.
- **DSA Tracker** – Track coding problems, topics, and practice progress.
- **Aptitude Tracker** – Record aptitude tests and scores.
- **Study Goals** – Set and manage daily or weekly preparation goals.
- **Company Application Tracker** – Track company applications, roles, and application status.
- **Interview Tracker** – Maintain interview rounds, questions, dates, and results.
- **Analytics Dashboard** – Visualize preparation progress and placement readiness.
- **User-wise Data Management** – Keep each user's preparation records separate.

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Recharts

### Backend
- Java 21
- Spring Boot
- Spring Security
- JWT Authentication
- REST APIs

### Database
- MySQL

### Tools
- Git
- GitHub
- Maven
- VS Code

## 🏗️ Project Structure

```text
PrepTrack/
├── frontend/
│   └── React + TypeScript application
├── backend/
│   └── Spring Boot REST API
└── README.md
```

## ⚙️ Getting Started

### Prerequisites
- Java 21
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/MadhulathaThuraka/PrepTrack.git
cd PrepTrack
```

### 2. Configure MySQL

Create a database:

```sql
CREATE DATABASE preptrack;
```

Configure your MySQL username, password, and database connection in the backend's `application.properties`.

### 3. Start the Backend

```bash
cd backend
./mvnw spring-boot:run
```

On Windows PowerShell, use:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🎯 Project Objective

PrepTrack aims to simplify placement preparation by bringing coding practice, aptitude, study planning, company applications, and interview tracking into one platform.

## 👩‍💻 Developer

**Madhulatha Thuraka**

B.Tech Computer Science and Engineering

GitHub: https://github.com/YOUR_USERNAME

---

*Built as a full-stack project to improve placement preparation and productivity.*
