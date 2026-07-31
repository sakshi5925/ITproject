<h1 align="center">🚀 CoCode - AI Powered Real-Time Collaborative Code Editor</h1>

<p align="center">
A modern collaborative code editor that enables multiple developers to write, edit, execute, and review code together in real time with AI-powered assistance.
</p>

---

# ✨ Features

### 👥 Real-Time Collaboration
- Create or join collaborative coding rooms using unique Room IDs.
- Live code synchronization across all connected users.
- Multiple developers can edit the same file simultaneously.

### 🤖 AI Coding Assistant (Gemini AI)
Integrated Google Gemini AI to improve developer productivity.

Supports:
- ✨ Code Completion
- 📖 Code Explanation
- 🐞 Debug Code
- 📝 Code Review
- ⚡ Code Optimization
- 📊 Time & Space Complexity Analysis
- 🧪 Test Case Generation

### 💻 Monaco Code Editor
- VS Code-like editing experience
- Syntax Highlighting
- Auto Indentation
- Multiple Language Support
- Smooth Editing Experience

### ▶️ Code Execution
- Execute code directly inside the editor.
- View program output in the integrated Output Console.

### 📂 File Management
- Create new files
- Upload files
- Delete files
- Switch between project files
- Auto-save changes

### 💬 Real-Time Chat
- Built-in chat system for room participants.
- Instant messaging powered by Socket.io.

### 💾 Auto Save
- Automatically saves edited files.
- Prevents accidental data loss.

### 🔐 Authentication
- Secure user authentication using JWT.
- Protected routes for authenticated users.

---

# 🛠 Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Monaco Editor
- Socket.io Client
- Axios
- React Router
- React Markdown

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.io
- JWT Authentication

---

## AI

- Google Gemini API

---

# 📁 Project Structure

```
CoCode/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── contexts/
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── models/
│   ├── middleware/
│   └── ...
│
└── README.md
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/sakshi5925/ITproject.git

cd ITproject
```

---

## 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside `backend/`

```env
PORT=3000

MONGO_URI=your_mongodb_uri

JWT_KEY=your_secret_key

GEMINI_API_KEY=your_gemini_api_key
```

Start backend

```bash
npm run dev
```

---

## 3. Frontend Setup

Open another terminal.

```bash
cd frontend

npm install

npm run dev
```

---

## 🌐 Run Application

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:3000
```

---

# 📸 Application Features

- 🔑 User Authentication
- 👥 Room Based Collaboration
- 💬 Live Chat
- 📂 File Explorer
- 💾 Auto Save
- 🤖 AI Assistant
- ▶️ Code Execution
- 📊 Complexity Analysis
- 🧪 Test Case Generation
- 📝 Code Review
- ⚡ Code Optimization
- 📖 Code Explanation

---

# 🚀 Future Enhancements

- Voice-enabled AI Assistant
- Video Calling
- Screen Sharing
- Collaborative Whiteboard
- GitHub Repository Integration
- Version History
- Cursor Tracking
- Live Presence Indicators
- AI Chat Assistant
- Docker-based Code Execution
- Multi-file Project Execution

---

# 🤝 Contributing

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Create a Pull Request

---

# 👩‍💻 Author

**Sakshi Kumari**

B.Tech Information Technology

IIIT Vadodara

GitHub: https://github.com/sakshi5925

---

# ⭐ Show Your Support

If you found this project helpful, please consider giving it a ⭐ on GitHub!
