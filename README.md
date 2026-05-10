# Bulk Mail App 🚀

A Full Stack MERN Bulk Mail Application built using React, Node.js, Express, MongoDB Atlas, and Nodemailer.

This application allows users to send bulk emails to multiple recipients, store email history in MongoDB, and view previously sent emails through a modern responsive dashboard with dark/light mode support.

---

# Features ✨

✅ Send Bulk Emails  
✅ Multiple Recipient Support  
✅ MongoDB Email Storage  
✅ Email History Dashboard  
✅ Success / Failure Status Messages  
✅ Dark Mode & Light Mode  
✅ Responsive UI  
✅ MERN Stack Architecture  
✅ Gmail SMTP Integration using Nodemailer  

---

# Tech Stack 🛠️

## Frontend
- React.js
- Vite
- Tailwind CSS
- Axios

## Backend
- Node.js
- Express.js
- Nodemailer
- Mongoose

## Database
- MongoDB Atlas

---

# Project Structure 📁

```bash
BulkMailApp/
│
├── frontend/
│
├── backend/
│   ├── models/
│   │   └── Email.js
│   │
│   ├── server.js
│   └── .env
│
└── README.md
```

---

# Installation ⚙️

## Clone Repository

```bash
git clone https://github.com/yourusername/BulkMailApp.git
```

---

# Backend Setup

## Navigate to backend

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

## Create .env file

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

EMAIL_USER=yourgmail@gmail.com

EMAIL_PASS=your_gmail_app_password
```

## Run backend

```bash
npm run dev
```

---

# Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Run frontend

```bash
npm run dev
```

---

# API Endpoints 📡

## Send Emails

```http
POST /api/mail/send
```

### Request Body

```json
{
  "subject": "Test Mail",
  "body": "Hello from Bulk Mail App",
  "recipients": [
    "example@gmail.com"
  ]
}
```

---

## Fetch Email History

```http
GET /api/mail/history
```

---

# MongoDB Features 📦

The application stores:

- Email Subject
- Email Body
- Recipient List
- Email Status
- Timestamp

---

# Screenshots 📷

## Light Mode
(Add screenshot here)

## Dark Mode
(Add screenshot here)

---

# Future Enhancements 🚀

- Admin Authentication
- JWT Login System
- CSV Upload
- Scheduled Emails
- Rich Text Email Editor
- Email Templates
- Analytics Dashboard

---

# Author 👨‍💻

Shyam Surya

---

# License 📄

This project is for educational and portfolio purposes.
