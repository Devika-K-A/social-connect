# Social Connect - AI-Powered Social Media Platform

A modern social media application featuring real-time interactions, image sharing, and AI-powered content moderation. Built with React and Flask.

![Social Connect Banner](frontend/src/logo.svg)

## 🚀 Key Features

*   **Modern UI/UX**: Glassmorphism design with smooth animations and responsive layout.
*   **User Authentication**: Secure registration and login using JWT (JSON Web Tokens).
*   **Create Posts**: Share thoughts and upload images with friends.
*   **AI Content Moderation**:
    *   **Toxicity Detection**: All comments are analyzed in real-time.
    *   **Auto-Blocking**: Severe hate speech and toxicity are automatically blocked.
    *   **Warnings**: Users receive warnings for inappropriate but non-severe language.
    *   **Dual-Engine AI**: Uses local Transformer models (Toxic-BERT) with Google Gemini AI fallback for advanced context understanding.
*   **Instant Interactions**:
    *   **Optimistic UI**: Likes trigger instantly without page reloads.
    *   **Commenting**: Discuss posts with chronological comment threads.

## 🛠 Tech Stack

### Frontend
*   **React 19**: Modern UI library for building interactive interfaces.
*   **CSS3**: Custom vanilla CSS with Glassmorphism variables.
*   **Axios**: For handling HTTP requests.
*   **Lucide React**: For beautiful vector icons.

### Backend
*   **Python Flask**: Lightweight and fast REST API server.
*   **SQLite**: Serverless database for data persistence (WAL enabled for concurrency).
*   **Flask-JWT-Extended**: For secure authentication.
*   **AI/ML Integration**:
    *   `transformers`: For local HuggingFace models.
    *   `google-generativeai`: For Gemini API integration.
    *   `unitary/toxic-bert`: Pre-trained model for toxicity detection.

## 📋 Prerequisites

*   **Node.js** (v14 or higher)
*   **Python** (3.8 or higher)
*   **Gemini API Key** (Optional, for enhanced moderation)

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/dishashiva/Mini-Project.git
cd Mini-Project
```

### 2. Backend Setup
Navigate to the backend directory and set up the Python environment.

```bash
cd backend
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

**Configuration**:
- Create a `.env` file in the `backend` folder (optional) or set environment variables.
- `GEMINI_API_KEY`: Your Google Gemini API key (for advanced AI moderation).

**Run the Server**:
```bash
python app.py
```
The server will start on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal and navigate to the frontend directory.

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```
The application will open at `http://localhost:3000`.

## 🧪 Usage Guide

1.  **Sign Up**: Create an account with your email and name.
2.  **Home Feed**: View posts from all users.
3.  **Create Post**: Click the top input box to write a post or upload an image.
4.  **Like**: Click the heart icon to like a post. Updates are instant!
5.  **Comment**: Click the bubble icon to open comments.
    -   *Try commenting*: "This is great!" -> Accepted.
    -   *Try commenting*: "You are stupid" -> Warning or Blocked (depending on severity).

## 📂 Project Structure

```
Mini-Project/
├── backend/
│   ├── app.py              # Main Flask application & routes
│   ├── database.py         # SQLite database operations
│   ├── social_media.db     # Database file (created on run)
│   └── uploads/            # Directory for user uploaded images
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable React components (Post, PostList, etc.)
│   │   ├── context/        # AuthContext for global state
│   │   ├── App.js          # Main React component
│   │   ├── App.css         # Global styles & glassmorphism
│   │   └── index.js        # Entry point
│   └── public/
└── README.md
```

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is open-source and available under the MIT License.
