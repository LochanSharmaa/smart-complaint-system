# 🗂️ AI-Based Smart Complaint Management System

**B.Tech 4th Semester | ESE AIML (Blended) Even Sem 2025-26**  
**Subject: AI Driven Full Stack Development (AI308B)**

---

## 📁 Project Structure

```
smart-complaint-system/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── complaintController.js
│   │   └── aiController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Complaint.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   └── aiRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── LoginPage.js
    │   │   ├── SignupPage.js
    │   │   ├── ComplaintFormPage.js
    │   │   ├── ComplaintListPage.js
    │   │   ├── ComplaintStatusPage.js
    │   │   └── AIAnalysisPage.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## ⚙️ Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/complaintDB
JWT_SECRET=your_super_secret_key
CLAUDE_API_KEY=your_anthropic_api_key
```

Start backend:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/signup | ❌ | Register user |
| POST | /api/auth/login | ❌ | Login user |
| GET | /api/auth/profile | ✅ | Get profile |
| POST | /api/complaints | ✅ | Add complaint |
| GET | /api/complaints | ✅ | Get all complaints |
| GET | /api/complaints/:id | ✅ | Get by ID |
| PUT | /api/complaints/:id | ✅ | Update status |
| DELETE | /api/complaints/:id | ✅ | Delete complaint |
| GET | /api/complaints/search?location=X | ✅ | Search by location |
| POST | /api/ai/analyze | ✅ | AI analysis |

---

## 🚀 Deployment on Render

### Backend (Web Service)
- **Build Command:** `npm install`
- **Start Command:** `node server.js`
- **Environment Variables:** Add all `.env` values in Render dashboard

### Frontend (Static Site)
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `build`
- **Set** `REACT_APP_API_URL` to your backend Render URL

---

## 🔐 Authentication
- JWT tokens with 7-day expiry
- bcryptjs password hashing (10 salt rounds)
- Protected routes via middleware

## 🤖 AI Features
- **Urgency Detection:** Low / Medium / High / Critical
- **Department Recommendation:** Based on category and description
- **Auto Response:** Professional reply generated for complainant
- **Summary:** Concise 1-2 sentence summary of complaint

---

## 📋 Test Cases

| Test Case | Expected Output |
|-----------|----------------|
| Add valid complaint | Complaint stored successfully |
| Missing title field | Validation error |
| Invalid email | Error message |
| Filter by location | Matching complaints displayed |
| Valid login | Token generated |
| Invalid password | Unauthorized error |
| Access without token | Access denied |
| Stored password | Encrypted format |
