🌟 SnapStack – Full Stack Image Sharing Platform

SnapStack is a modern full-stack image sharing application that allows users to upload, store, and view image-based posts in real time.

The application integrates cloud storage, REST APIs, and a dynamic React frontend to deliver a seamless user experience.

🚀 Live Features

 - 📸 Upload images with captions

- ☁️ Store images securely using ImageKit (Cloud Storage)

- 🗄 Persist post data in MongoDB

- 📰 Dynamic feed displaying all posts

- ⚡ Fast API communication using Axios

- 🔄 Real-time frontend-backend integration


🏗️ System Architecture

        React Frontend
              │
              ▼
      Express REST API
              │
      ┌───────┴────────┐
      ▼                ▼
 ImageKit          MongoDB
 (Image Storage)   (Post Data)


🔍 Flow Explanation

1. User uploads image via React frontend.

2. Multer handles file upload in Express backend.

3. Image is sent to ImageKit cloud storage.

4. ImageKit returns a public URL.

5. URL + caption is saved in MongoDB.

6. Feed fetches and displays stored posts.

## 🛠️ Tech Stack ### 
🔹 Frontend 
- React.js 
- Axios 
- React Router 
- CSS 

🔹 Backend 
- Node.js 
- Express.js 
- MongoDB (Mongoose) 
- Multer (File Upload) 
- ImageKit (Cloud Storage) 
- dotenv 
- CORS

📁 Project Structure

snapstack/
│
├── frontend/
│   ├── components/
│   │   ├── CreatePost.jsx
│   │   └── Feed.jsx
│   ├── main.jsx
│   ├── App.jsx
│   └── styles
│
├── backend/
│   ├── app.js
│   ├── server.js
│   ├── db.js
│   ├── models/
│   │   └── post.model.js
│   ├── services/
│   │   └── storage.service.js
│   └── package.json
│
└── README.md

