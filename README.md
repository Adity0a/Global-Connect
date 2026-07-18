# Global Connect - Networking Platform

Global Connect is a full-stack networking platform designed to connect professionals and students. It features real-time messaging, post sharing, job listings, and an AI-powered chat assistant.

## 🚀 Features

- **User Authentication**: Secure signup and login using JWT and Bcrypt.
- **Real-time Messaging**: Instant chat functionality powered by Socket.IO.
- **Social Feed**: Create, like, and comment on posts with image support (Cloudinary).
- **Job Board**: Post and search for job opportunities.
- **AI Assistant**: Integration with Groq AI for intelligent assistance.
- **Admin Dashboard**: Specialized interface for platform management.
- **Profile Management**: Customizable user profiles with professional details.

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Material UI, Axios.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **Real-time**: Socket.IO.
- **Storage**: Cloudinary (for images).
- **AI**: Groq API.
- **Deployment**: Render/Vercel.

## 📋 Prerequisites

- Node.js (v16+)
- MongoDB Atlas account or local MongoDB instance.
- Cloudinary account for image uploads.
- Groq API key (optional, for AI features).

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/global-connect.git
cd global-connect
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend/` directory:
```env
PORT=5003
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_secret_key
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=your_admin_password
```
Run the server:
```bash
npm start
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
Create a `.env` file in the `frontend/` directory:
```env
VITE_BACKEND_URL=http://localhost:5003
VITE_SOCKET_URL=http://localhost:5003
VITE_GROQ_API_KEY=your_groq_api_key
```
Run the development server:
```bash
npm run dev
```

## ⚠️ Important Deployment Notes

### WebSockets on Vercel
Note that **Vercel Serverless Functions do not natively support persistent WebSockets**. While the Express API can be hosted on Vercel, the Socket.IO functionality (Chat) will not work correctly in production there.

**Recommended Production Hosting:**
- **Render.com** (Supports persistent processes for WebSockets)
- **Railway.app**
- **DigitalOcean / AWS / VPS**

## 📄 License
ISC

## 🔧 Vercel Deployment Troubleshooting

If you encounter a **500 Internal Server Error** or **FUNCTION_INVOCATION_FAILED** on Vercel:

1.  **Environment Variables**: Ensure you have added all variables from `backend/.env` to the Vercel Dashboard (**Settings > Environment Variables**).
2.  **Serverless Mode**: The `server.js` is configured to export the `app` for Vercel. Do not use `npm start` in Vercel's build settings; let Vercel handle the entry point via `vercel.json`.
3.  **Database Access**: 
    - Make sure your MongoDB Atlas cluster allows connections from all IP addresses (`0.0.0.0/0`) as Vercel uses dynamic IPs.
    - If you see `ECONNREFUSED` locally, ensure your internet connection doesn't block custom DNS or MongoDB ports. The server is configured to use Google/Cloudflare DNS locally to help with connection issues.
4.  **Socket.IO**: Reminder that Socket.IO will not work on Vercel. If your app crashes due to Socket.IO, check if you are trying to use persistent connections.
