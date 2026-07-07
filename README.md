# ☁️ File Vault

> A secure cloud-based file storage application that allows users to upload, manage, and access files from anywhere using cloud storage.

![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=node.js)
![Express](https://img.shields.io/badge/Framework-Express-000000?logo=express)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb)
![Cloudinary](https://img.shields.io/badge/Cloud-Cloudinary-3448C5?logo=cloudinary)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📌 Overview

**File Vault** is a modern cloud-based file management system that enables users to securely upload, store, organize, search, download, and delete files. It demonstrates real-world cloud computing concepts by integrating cloud storage, authentication, REST APIs, and database management.

This project was built to understand practical cloud computing while following industry-standard full-stack development practices.

---

## 🚀 Features

### 🔐 Authentication
- User Registration
- Secure Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes

### ☁️ Cloud Storage
- Upload files to Cloudinary
- Store file metadata in MongoDB Atlas
- Secure cloud file URLs
- Fast CDN delivery

### 📁 File Management
- Upload Files
- View All Uploaded Files
- Download Files
- Delete Files
- Search Files
- File Type Detection
- Storage Usage Display

### 📊 Dashboard
- Total Files Uploaded
- Storage Usage
- Recent Uploads
- User Information

### 🛡 Security
- JWT Authentication
- Password Encryption
- Environment Variables
- Protected APIs
- Input Validation

---

# 🏗 Architecture

```
                React Frontend
                      │
                      │ REST API
                      ▼
              Express.js Backend
               │              │
               │              │
               ▼              ▼
        MongoDB Atlas     Cloudinary
      (Metadata Storage) (File Storage)
```

---

# 🛠 Tech Stack

## Frontend
- React
- Vite
- React Router
- Axios
- Tailwind CSS

## Backend
- Node.js
- Express.js
- JWT
- bcrypt
- Multer

## Database
- MongoDB Atlas

## Cloud Services
- Cloudinary

## Deployment
- Vercel
- Render

---

# 📂 Project Structure

```
File-Vault
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   └── server.js
│
├── .gitignore
├── README.md
└── LICENSE
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/file-vault.git

cd file-vault
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret
```

Start backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Create

```
frontend/.env
```

```env
VITE_API_URL=http://localhost:5000/api
```

Run frontend

```bash
npm run dev
```

---

# 📷 Screenshots

## Login Page

> Add Screenshot Here

---

## Dashboard

> Add Screenshot Here

---

## File Upload

> Add Screenshot Here

---

## File Management

> Add Screenshot Here

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| GET | /api/auth/profile | Get User Profile |

---

## Files

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/files/upload | Upload File |
| GET | /api/files | Get All Files |
| DELETE | /api/files/:id | Delete File |
| GET | /api/files/:id | Get File |
| GET | /api/files/download/:id | Download File |

---

# 🔒 Security Features

- JWT Authentication
- bcrypt Password Hashing
- Environment Variables
- Protected API Routes
- Secure Cloud Storage
- Input Validation

---

# ☁️ Cloud Computing Concepts Demonstrated

- Cloud Storage
- Cloud Database
- RESTful APIs
- Authentication & Authorization
- Secure File Management
- Cloud Deployment
- Client-Server Architecture
- CDN-Based File Delivery

---

# 🎯 Learning Outcomes

By building this project, you gain hands-on experience with:

- Full-Stack Web Development
- Cloud Computing Fundamentals
- Authentication Systems
- File Upload Handling
- Cloud Storage Integration
- Database Design
- REST API Development
- Deployment to Cloud Platforms

---

# 🚀 Future Enhancements

- Folder Management
- File Sharing via Public Links
- Role-Based Access Control
- Email Verification
- Password Reset
- Drag & Drop Upload
- Multiple File Upload
- File Versioning
- Activity Logs
- Storage Analytics
- Dark/Light Theme Toggle
- Two-Factor Authentication (2FA)

---

# 👨‍💻 Author

**Bavitha S**

Computer Science Engineering Student

Passionate about Full Stack Development, Cloud Computing, and Building Practical Applications.

---

# 📄 License

This project is licensed under the **MIT License**.

---

⭐ If you found this project helpful, consider giving it a **Star** on GitHub!
