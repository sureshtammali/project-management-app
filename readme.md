# 📋 Project Management Application

A modern, full-stack project management platform built with React, Node.js, and MongoDB. Streamline your team's productivity with intuitive task management, project tracking, and workspace collaboration.

---

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/sureshtammali/project-management-app.git
   cd project-management-app
   ```

2. **Run the application**
   ```bash
   # Easy way
   start-dev.bat
   
   # Or manually
   cd backend && npm install && npm run dev
   cd frontend && npm install && npm run dev
   ```

3. **Access the application**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8000

---

## ✨ Features

- 🏢 **Multi-Workspace Support** - Organize projects across different workspaces
- 📊 **Project Management** - Create and track multiple projects
- ✅ **Task Management** - CRUD operations with filters and search
- 👥 **Team Collaboration** - Member roles and access control
- 📈 **Analytics Dashboard** - Project and task statistics
- 🎨 **Modern UI** - Built with React and TailwindCSS
- 🔒 **Secure Backend** - Node.js with MongoDB
- 🚀 **Easy Setup** - One-click development environment

---

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite for fast development
- TailwindCSS + Shadcn UI
- React Query for state management
- React Hook Form + Zod validation

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- TypeScript
- JWT authentication
- RESTful API design

---

## 📁 Project Structure

```
project-management-app/
├── backend/          # Node.js API server
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── config/
│   └── package.json
├── frontend/         # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── lib/
│   └── package.json
└── start-dev.bat     # Development startup script
```

---

## 🔧 Configuration

1. **Backend Environment** (`.env` file is pre-configured)
   - MongoDB: Uses local MongoDB by default
   - Port: 8000
   - CORS: Configured for frontend

2. **Database Setup**
   - Local MongoDB (recommended for development)
   - Or update `MONGO_URI` in `.env` for cloud database

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Suresh Tammali**
- GitHub: [@sureshtammali](https://github.com/sureshtammali)

---

⭐ **Star this repository if you found it helpful!**

