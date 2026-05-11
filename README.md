# A+ Learning Platform

A+ is a full-stack educational platform inspired by W3Schools and expanded for coding education, exam practice, digital learning resources, and academic tools.

It combines:

- A modern Next.js frontend
- A TypeScript/Express backend
- MongoDB for persistence
- NextAuth for frontend authentication
- JWT-based backend auth support
- Firebase Storage for file and image uploads

The platform is designed for:

- Coding tutorials and references
- WAEC, BECE, NOVDEC, and tertiary exam preparation
- PDF and PowerPoint learning resources
- News and education updates
- Student productivity and academic utility tools
- Admin-driven content management

## Workspace Structure

```text
A+/
├─ frontend/   -> Next.js App Router application
├─ Backend/    -> Express + TypeScript API server
└─ README.md   -> Project overview
```

## Frontend Overview

Location:

```text
C:\Users\acer\Desktop\A+\frontend
```

Frontend stack:

- Next.js App Router
- TypeScript
- Tailwind CSS
- NextAuth.js
- Monaco Editor
- Firebase Storage client upload

### Main frontend features

- W3Schools-style homepage and navigation
- Tutorials with code examples and "Try it Yourself"
- Live Monaco code editor with preview
- Reference library for HTML, CSS, and JavaScript
- Quiz app and CBT simulator
- Exam practice pages for BECE, WAEC, NOVDEC, and tertiary
- PDF and slide resource viewer
- News application
- User dashboard
- Utility apps:
  - Scientific calculator
  - GPA calculator
  - Grade predictor
  - Study timer
  - Typing speed test
  - Flashcards
  - Coding challenges
  - Performance tracker
  - Recommendations
  - Global search
  - Trending content
  - AI tutor starter
- Admin dashboards for tutorials, resources, quizzes, users, and news

### Important frontend route groups

- `/` -> homepage
- `/tutorials/[slug]` -> tutorial pages
- `/editor` -> live code editor
- `/references` -> references
- `/resources/[id]` -> file viewer
- `/resources/pdf` -> PDF library
- `/resources/slides` -> slide library
- `/news` -> news list
- `/news/[slug]` -> single news article
- `/dashboard` -> learner dashboard
- `/apps/*` -> app suite
- `/exams/*` -> exam prep sections
- `/admin/*` -> admin workspace
- `/login`, `/register` -> auth pages

### Frontend architecture notes

- The frontend supports demo/local fallback seed data.
- When backend API environment variables are present, the frontend uses the backend server for:
  - auth
  - tutorials
  - resources
  - quizzes
  - references
  - news
  - admin user listing
- The frontend proxies some protected admin actions through Next route handlers while using backend-issued tokens stored in the session.

## Backend Overview

Location:

```text
C:\Users\acer\Desktop\A+\Backend
```

Backend stack:

- Node.js
- Express
- TypeScript
- MongoDB + Mongoose
- Zod validation
- JWT auth middleware

### Backend API structure

Base URL:

```text
http://localhost:4000/api/v1
```

Main route groups:

- `/auth`
- `/tutorials`
- `/references`
- `/resources`
- `/quizzes`
- `/exams`
- `/news`
- `/users`
- `/bookmarks`
- `/admin`

### Backend modules currently scaffolded

- Config:
  - environment loading
  - MongoDB connection
- Middleware:
  - validation
  - auth
  - admin guard
  - error handling
  - not found handling
- Models:
  - User
  - Tutorial
  - Resource
  - Quiz
  - News
  - Bookmark
- Services:
  - auth
  - tutorials
  - resources
  - quizzes
  - news
  - users
  - bookmarks
- Controllers and route handlers for the core modules

## Authentication Flow

Frontend:

- Uses NextAuth credentials provider
- Login and register pages are custom-designed
- Session stores role, id, and backend access token

Backend:

- Supports register and login endpoints
- Issues JWT tokens for authenticated API access
- Protects admin routes with `requireAuth` + `requireAdmin`

## Database

Primary database:

- MongoDB Atlas

Current major collections:

- users
- tutorials
- resources
- quizzes
- news
- bookmarks

## Storage

Frontend uploads currently use:

- Firebase Storage

Used for:

- PDFs
- PowerPoint files
- news images

## News System

The platform includes a full education-focused news system.

News categories:

- WAEC
- BECE
- NOVDEC
- TERTIARY
- TECH
- CAMPUS

News features:

- Public news listing
- Article detail pages
- Search and category filtering
- Trending articles
- Related articles
- Admin create/edit/delete
- Publish/unpublish
- SEO-friendly slug routing

## Admin System

Admin features currently included:

- Tutorial management
- Resource management
- User role management
- Quiz creator starter
- News management
- File upload interface

## App Suite

The `/apps` section acts as a module directory for the platform.

Included app groups:

- Core Learning Apps
- Exam & Practice Apps
- Resource Apps
- Utility Apps
- Skill-Building Apps
- User & Discovery Apps
- Advanced Apps

This makes the platform feel more like a complete educational operating system rather than a basic tutorial site.

## Environment Variables

### Frontend

Create:

```text
C:\Users\acer\Desktop\A+\frontend\.env.local
```

Suggested values:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-a-long-random-secret
NEXT_PUBLIC_APP_URL=http://localhost:3000

BACKEND_API_URL=http://localhost:4000/api/v1
NEXT_PUBLIC_BACKEND_API_URL=http://localhost:4000/api/v1

MONGODB_URI=your-mongodb-uri
MONGODB_DB=aplus-academy

NEXT_PUBLIC_FIREBASE_API_KEY=your-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

### Backend

Create:

```text
C:\Users\acer\Desktop\A+\Backend\.env
```

Suggested values:

```env
PORT=4000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
MONGODB_URI=your-mongodb-uri
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
```

## Running the Project

### 1. Start backend

```bash
cd C:\Users\acer\Desktop\A+\Backend
npm install
npm run dev
```

Backend should run at:

```text
http://localhost:4000
```

Health check:

```text
http://localhost:4000/health
```

### 2. Start frontend

```bash
cd C:\Users\acer\Desktop\A+\frontend
npm install
npm run dev
```

Frontend should run at:

```text
http://localhost:3000
```

## Example URLs

Frontend:

- `http://localhost:3000/`
- `http://localhost:3000/apps`
- `http://localhost:3000/dashboard`
- `http://localhost:3000/news`
- `http://localhost:3000/exams`
- `http://localhost:3000/admin`

Backend:

- `http://localhost:4000/health`
- `http://localhost:4000/api/v1/news`
- `http://localhost:4000/api/v1/tutorials`
- `http://localhost:4000/api/v1/resources`

## Current State

What is already built:

- Full frontend experience with many routes and modules
- Working backend scaffold with MongoDB connection
- Frontend-backend integration for major read/auth flows
- News module
- Learner dashboard
- Admin dashboards
- App suite structure

What can be improved next:

- Finish moving all admin mutations fully to backend routes
- Add backend CRUD for tutorials/resources/quizzes/users
- Add comments system for news
- Add real analytics and progress persistence
- Add Cloudinary or a dedicated media service if desired
- Add automated tests
- Add API docs
- Add rate limiting and request logging persistence

## Project Goal

The long-term goal of A+ is to be a professional education platform that combines:

- coding education
- academic revision
- digital tools
- school/campus information
- learner personalization
- content management

in one scalable ecosystem.
