# A+ Academy

A production-oriented coding education platform built with Next.js App Router, TypeScript, Tailwind CSS, Monaco Editor, NextAuth.js, MongoDB via Mongoose, and Firebase Storage.

## Features

- W3Schools-inspired homepage, sticky navigation, tutorial layout, and green-themed UI
- Interactive tutorials with code blocks and Try it Yourself workflow
- Monaco-powered live code editor with split preview
- Searchable references for HTML, CSS, and JavaScript
- Quiz and score tracking UI
- Authentication with NextAuth credentials
- Admin dashboard for tutorials, resources, uploads, and role management
- PDF and PowerPoint resource viewer
- Firebase-powered PDF/PPT/PPTX uploads with validation and progress feedback
- Backend API first persistence with MongoDB on the Express backend, plus demo-mode fallback only when neither backend nor MongoDB is configured

## Install

```bash
npm install
```

## Environment Variables

Create `.env.local` in the project root:

```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-a-long-random-secret
NEXT_PUBLIC_APP_URL=http://localhost:3000

BACKEND_API_URL=http://localhost:4000/api/v1
NEXT_PUBLIC_BACKEND_API_URL=http://localhost:4000/api/v1

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net
MONGODB_DB=aplus-academy

NEXT_PUBLIC_FIREBASE_API_KEY=your-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

## Backend + MongoDB Setup

The recommended architecture is:

`frontend -> backend API -> MongoDB`

1. Create a MongoDB Atlas cluster.
2. Add the connection string to `Backend/.env` as `MONGODB_URI`.
3. Set `BACKEND_API_URL` and `NEXT_PUBLIC_BACKEND_API_URL` in the frontend env to `http://localhost:4000/api/v1`.
4. Whitelist your IP in Atlas.
5. Start the backend first, then the frontend.

The frontend will only run in demo mode if neither a backend API nor a direct MongoDB connection is configured.

## Firebase Storage Setup

1. Create a Firebase project.
2. Enable Storage.
3. Add a Web App in Firebase settings.
4. Copy the Firebase config values into `.env.local`.
5. Configure Firebase Storage rules to allow authenticated uploads for your admin workflow.

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Demo Credentials

- Admin: `admin@aplus.dev` / `admin123`
- Learner: `learner@aplus.dev` / `learner123`

## Production Notes

- Replace demo credentials by provisioning real users in MongoDB.
- Add Firebase Storage security rules for role-based uploads.
- Switch sample external resource URLs to your own stored files.
- Add database indexes and analytics as your content library grows.


Run the app locally, then open the routes in your browser.

From `C:\Users\acer\Desktop\A+\frontend`:
```bash
npm run dev
```


view pages
Then visit `http://localhost:3000`.

Main pages:
- Home: `http://localhost:3000/`
- Login: `http://localhost:3000/login`
- Register: `http://localhost:3000/register`
- Dashboard: `http://localhost:3000/dashboard`
- Apps hub: `http://localhost:3000/apps`
- Exams hub: `http://localhost:3000/exams`
- References: `http://localhost:3000/references`
- Editor: `http://localhost:3000/editor`
- Admin: `http://localhost:3000/admin`

Useful app routes:
- `http://localhost:3000/apps/quiz`
- `http://localhost:3000/apps/cbt`
- `http://localhost:3000/apps/calculator`
- `http://localhost:3000/apps/typing-test`
- `http://localhost:3000/apps/gpa`
- `http://localhost:3000/apps/grade-predictor`
- `http://localhost:3000/apps/study-timer`
- `http://localhost:3000/apps/coding-challenges`
- `http://localhost:3000/apps/flashcards`
- `http://localhost:3000/apps/performance`
- `http://localhost:3000/apps/recommendations`
- `http://localhost:3000/apps/search`
- `http://localhost:3000/apps/trending`
- `http://localhost:3000/apps/ai-tutor`

Exam/resource routes:
- `http://localhost:3000/exams/bece`
- `http://localhost:3000/exams/waec`
- `http://localhost:3000/exams/novdec`
- `http://localhost:3000/exams/tertiary`
- `http://localhost:3000/resources/pdf`
- `http://localhost:3000/resources/slides`

If you want, I can also create a single “site map” page inside the app that lists every route as clickable cards.
