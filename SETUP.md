# Learning Support Platform - Setup Guide

This is a full-stack Learning Support Platform built with Next.js 16 (Frontend), Node.js/Express (Backend), and MongoDB (Database).

## Project Structure

```
├── app/                      # Next.js frontend
│   ├── login/               # Login page
│   ├── register/            # Registration page
│   ├── dashboard/           # Dashboard page
│   ├── courses/             # Courses list and detail pages
├── components/              # Reusable React components
│   ├── course/             # Course-related components
│   └── layout/             # Layout components
├── lib/                     # Utilities and hooks
│   ├── api.ts              # API client functions
│   └── auth-context.tsx    # Authentication context
└── public/                  # Static assets
```

### 1. Frontend Setup

In the project root directory, install dependencies:
```bash
pnpm install
```

Create a `.env.local` file for frontend environment variables:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
pnpm dev
```

The frontend will run on `http://localhost:3000`

## Features

### Authentication
- User registration and login
- JWT-based authentication with httpOnly cookies
- Protected routes for authenticated users

### Courses
- Browse and search courses
- Filter by category and delivery mode
- Course detail pages with lessons
- Enroll in courses
- View your enrolled courses

### Dashboard
- Welcome greeting with user info
- Display course statistics
- Featured courses section
- Your learning section with enrolled courses