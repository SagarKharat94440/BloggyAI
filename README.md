# BloggyAI

A full-stack blog application with AI-powered content generation, image optimization, and a modern React frontend.

## Features

- 📝 Create, edit, and publish blog posts
- 🤖 AI-powered blog content generation using Google Gemini
- 🖼️ Image upload and optimization via ImageKit
- 💬 Comment system with admin approval
- 🔐 Admin authentication with JWT
- 📱 Responsive design with Tailwind CSS

## Tech Stack

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT for authentication
- ImageKit for image storage
- Google Gemini AI for content generation

### Frontend
- React + Vite
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling
- Quill rich text editor
- Framer Motion for animations

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- ImageKit account
- Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd BloggyAI
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

### Environment Variables

#### Backend (`backend/.env`)
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017
GEMINI_API_KEY=your-gemini-api-key
IMAGEKIT_PUBLIC_KEY=your-imagekit-public-key
IMAGEKIT_PRIVATE_KEY=your-imagekit-private-key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your-id
JWT_SECRET=your-jwt-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your-admin-password
```

#### Frontend (`frontend/.env`)
```env
VITE_BASE_URL=http://localhost:5000
VITE_ADMIN_EMAIL=admin@example.com
VITE_ADMIN_PASSWORD=your-admin-password
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm start
```

2. Start the frontend development server:
```bash
cd frontend
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
BloggyAI/
├── backend/
│   ├── configs/         # Database, ImageKit, Gemini configs
│   ├── controllers/     # Route handlers
│   ├── middlewares/     # Auth and file upload middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   └── server.js        # Entry point
├── frontend/
│   ├── public/          # Static assets
│   └── src/
│       ├── assets/      # Images and static data
│       ├── components/  # Reusable UI components
│       ├── context/     # React context for state
│       └── pages/       # Page components
└── README.md
```

## API Endpoints

### Blog Routes
- `GET /api/blog/all` - Get all published blogs
- `GET /api/blog/:blogId` - Get blog by ID
- `POST /api/blog/add` - Add new blog (auth required)
- `POST /api/blog/delete` - Delete blog
- `POST /api/blog/toggle-publish` - Toggle publish status (auth required)
- `POST /api/blog/generate` - Generate content with AI (auth required)

### Comment Routes
- `POST /api/blog/add-comment` - Add a comment
- `POST /api/blog/comment` - Get comments for a blog

### Admin Routes
- `POST /api/admin/login` - Admin login
- `GET /api/admin/blogs` - Get all blogs (auth required)
- `GET /api/admin/comments` - Get all comments (auth required)
- `GET /api/admin/dashboard` - Get dashboard stats (auth required)
- `POST /api/admin/delete-comment` - Delete comment (auth required)
- `POST /api/admin/approve-comment` - Approve comment (auth required)

## License

ISC
