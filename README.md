# Smart Volunteer Allocation System

A full-stack web application designed to simplify and automate volunteer management and allocation. The system provides a centralized platform where organizations can manage volunteers, users, and allocation activities efficiently.

## 🚀 Overview

The **Smart Volunteer Allocation System** helps organizations manage their volunteer operations through a web-based platform.

The application follows a modern full-stack architecture with a **React frontend** and **Node.js/Express backend**, using **MongoDB** for data management.

### Key Objectives

* Manage volunteer information efficiently
* Organize volunteer allocation
* Provide secure user authentication
* Maintain organization and volunteer data
* Reduce manual effort in volunteer management
* Provide a user-friendly dashboard for managing activities

---

## ✨ Features

### 👤 User Management

* User registration and login
* Secure authentication using JWT
* User information management
* Role-based access support

### 🤝 Volunteer Management

* Add and manage volunteer information
* Maintain volunteer profiles
* Manage volunteer-related data
* Support volunteer allocation activities

### 🏢 Organization Management

* Organization information management
* Manage organization-related activities
* Connect organizations with volunteers

### 🔐 Authentication & Security

* JWT-based authentication
* Protected API routes
* Environment variable support
* CORS configuration

### 📧 Email Support

* Email functionality using Nodemailer
* Support for system-related email communication

### 📊 Dashboard

* Centralized management interface
* Data visualization and charts
* Responsive frontend interface

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Material UI (MUI)
* Axios
* React Router
* Formik
* Yup
* Recharts
* JavaScript

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Nodemailer
* CORS
* dotenv

### Development Tools

* Git
* GitHub
* npm
* Vite
* Nodemon

---

## 📁 Project Structure

```text
smart-vounteer-allocation-system-management/
│
├── backend/
│   ├── controllers/
│   │   ├── Organization.js
│   │   ├── User.js
│   │   └── Volunteer.js
│   │
│   ├── mailer/
│   │
│   ├── models/
│   │
│   ├── routes/
│   │   ├── Organization.js
│   │   ├── User.js
│   │   └── Volunteer.js
│   │
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── package.json
└── README.md
```

The repository is organized into separate frontend and backend applications, with backend controllers for organization, user, and volunteer functionality.

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/SMDANAS02/smart-vounteer-allocation-system-management.git
```

```bash
cd smart-vounteer-allocation-system-management
```

---

## 🔧 Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file :

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password
```

Start the backend:

```bash
npm start
```

The backend uses Express, Mongoose, JWT, Nodemailer, dotenv and CORS.

---

## 💻 Frontend Setup

Open a new terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend is built with React and Vite and uses libraries including Material UI, Axios, React Router, Formik, Yup and Recharts.

---

## 🔑 Environment Variables

Do not commit sensitive information such as:

* MongoDB credentials
* JWT secrets
* Email passwords
* API keys

Add `.env` to your `.gitignore` file:

```gitignore
.env
node_modules/
dist/
```

---

## 🔄 Application Flow

```text
User
  │
  ▼
React Frontend
  │
  │ HTTP Requests
  ▼
Express.js Backend
  │
  ├── Authentication
  ├── User Management
  ├── Volunteer Management
  └── Organization Management
  │
  ▼
MongoDB Database
```

---

## 📌 Future Improvements

* Intelligent volunteer-to-task matching
* Advanced volunteer recommendation system
* Real-time notifications
* Volunteer availability tracking
* Attendance management
* Advanced analytics and reporting
* Admin dashboard improvements
* Deployment with CI/CD
* Mobile application support

---

## 👨‍💻 Author

**Mohamed Anas S**

Information Technology Student
V.S.B Engineering College, Karur

* GitHub: [SMDANAS02](https://github.com/SMDANAS02)
* LeetCode: [mdanas02](https://leetcode.com/u/mdanas02/)

---

## 📄 License

This project is developed for educational and project purposes.

---

⭐ If you find this project useful, consider giving the repository a star!
