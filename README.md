# 🎓 University AI Assistant – Frontend

A modern frontend web application for the **University AI Assistant** system, designed to help students get instant answers to academic inquiries through an AI-powered chat interface.

---

## 🚀 Features

### 👩‍🎓 Students
- Secure login using **University ID & Password**
- Student account registration
- Unlimited AI chat conversations
- Conversation history saving
- Conversation management (create, delete, switch)
- Profile management (edit info)
- Profile picture upload

### 👤 Guests
- Quick login via **Google OAuth**
- Limited number of daily questions
- Lightweight interface (no chat history)

### 🌟 General
- Dark / Light mode support
- Fully responsive design
- Modern and clean UI
- High performance with **Vite**
- Secure authentication using **JWT**
- Full Arabic language support (RTL)

---

## 🧰 Tech Stack

- **React 18**
- **Vite**
- **Zustand** (State Management)
- **React Router v6**
- **Axios**
- **React Icons**
- **CSS Variables** (Theming)

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js `>= 18`
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/your-username/university-ai-frontend.git
cd university-ai-frontend


2. Install dependencies
npm install

npm run dev

📁 Project Structure
src/
├── api/                    # API services
│   ├── axios.js
│   ├── auth.js
│   ├── chat.js
│   └── profile.js
├── components/
│   ├── auth/
│   ├── chat/
│   ├── common/
│   ├── layout/
│   ├── profile/
│   └── settings/
├── pages/
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── ChatPage.jsx
│   └── SettingsPage.jsx
├── store/
│   ├── authStore.js
│   ├── chatStore.js
│   └── themeStore.js
├── styles/
│   └── globals.css
├── utils/
│   ├── constants.js
│   └── helpers.js
├── App.jsx
└── main.jsx
