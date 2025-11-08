# Project Management Setup Guide

## Quick Start

1. **Run the setup script:**
   ```bash
   start-dev.bat
   ```

## Manual Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - The `.env` file is already created with default values
   - For production, update the values in `.env`:
     - `MONGO_URI`: Your MongoDB connection string
     - `JWT_SECRET`: A secure random string
     - `SESSION_SECRET`: A secure random string
     - `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: For Google OAuth (optional)

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend server:
   ```bash
   npm run dev
   ```

## Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## Database Setup
- The app will work with a local MongoDB instance
- Default database name: `project_management`
- Make sure MongoDB is running on your system

## Notes
- The application will create necessary database collections automatically
- For Google OAuth, you need to set up Google Cloud Console credentials
- All critical configuration issues have been fixed