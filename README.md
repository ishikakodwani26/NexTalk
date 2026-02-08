# NexTalk – Real-Time Chat Application

**NexTalk** is a lightweight real-time chat application built using a pure **vanilla JavaScript frontend** and a **Node.js + Socket.io backend**.  
It enables instant messaging with persistent storage, session handling, and scalable client-server communication.

---

## 🚀 Tech Stack

### Frontend
- **HTML5** – Application structure  
- **JavaScript (ES6+)** – Client-side logic  
- **Tailwind CSS v4** – Modern responsive styling  
- **Socket.io Client v4** – Real-time communication  
- **Vite** – Development server & build tool  
- **Font Awesome** – Icons  

### Backend
- **Node.js** – Runtime environment  
- **Express.js** – Web framework  
- **Socket.io v4** – WebSocket-based real-time messaging  
- **MongoDB** – NoSQL database  
- **Mongoose** – MongoDB object modeling  
- **Express Session** – Session management  
- **CORS** – Cross-origin request handling  
- **dotenv** – Environment configuration  

### Development Tools
- **Nodemon** – Automatic server restart  
- **npm** – Package manager  

---

## 🏗 Architecture

- **Client–Server Model**
- **REST APIs + WebSockets** for communication  
- **MVC Pattern** (Models, Controllers, Routes)  
- **Pure Vanilla JavaScript Frontend** *(No React, Angular, or Vue used)*

---

## 📦 Database

**MongoDB (NoSQL)** is used for storing:
- User data  
- Chat messages  
- Session-related information  

---

## ✨ Features

- Real-time messaging using **Socket.io**
- Persistent chat storage with **MongoDB**
- Session-based authentication
- Clean and responsive UI using **Tailwind CSS**
- Lightweight **vanilla JS** frontend
- Scalable **modular backend architecture**

---

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/your-username/NexTalk.git

# Navigate into project folder
cd NexTalk

# Install backend dependencies
npm install

# Start development server
npm run dev
