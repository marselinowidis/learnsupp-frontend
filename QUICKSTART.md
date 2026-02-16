# Learning Support Platform - Quick Start Guide

Get the Learning Support Platform up and running in 5 minutes!

## Step 1: Frontend Setup

### 1.1 Install Dependencies
```bash
pnpm install
```

### 1.2 Create Environment File
Create a file named `.env.local` in the project root with:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 1.3 Start Frontend Server
```bash
pnpm dev
```

You should see: `Ready in X.XXs` and a local URL (typically `http://localhost:3000`)

## Step 2: Access the Application

1. Open your browser and go to `http://localhost:3000`
2. You'll be redirected to the login page

## Test Accounts

The database has been seeded with sample courses. Create a new account:

1. Click **"Sign up"** on the login page
2. Fill in your details:
   - Full Name: John Doe
   - Email: john@example.com
   - Password: password123
3. Click **"Create Account"**

## Explore the Features

### Dashboard
- View course statistics
- See featured courses
- Browse your enrolled courses

### Browse Courses
- Click "Courses" in the sidebar
- Search for courses by title
- Filter by category and delivery mode
- Click course card to see full details

### Course Details
- View course description and lessons
- See course stats (rating, duration, students)
- Enroll in the course
- View lessons list with content

### Search
- Click "Search" in the sidebar
- Search for any course topic
- View filtered results

### Account Management
- User info displayed in sidebar
- Click "Sign Out" to logout

## File Structure Overview

```
project-root/
├── app/                           # Next.js Pages
│   ├── login/page.tsx            # Login page
│   ├── register/page.tsx         # Registration page
│   ├── dashboard/page.tsx        # Dashboard with stats
│   ├── courses/page.tsx          # Courses list with filters
│   ├── courses/[id]/page.tsx    # Course details
│
├── components/
│   ├── course/CourseCard.tsx     # Course card component
│   ├── course/LessonsList.tsx    # Lessons display
│   └── layout/Sidebar.tsx        # Navigation sidebar
│
├── lib/
│   ├── api.ts                    # API client
│   └── auth-context.tsx          # Authentication state
│
└── SETUP.md                      # Detailed setup guide
```

## Architecture Overview

**Frontend → Backend Flow:**
1. User interacts with React component
2. Component calls API via axios client
3. API client sends request to backend
4. Backend validates JWT token
5. MongoDB query executes
6. Response sent back to frontend
7. Component updates with new data

**Authentication Flow:**
1. User registers/logs in
2. Backend creates JWT token
3. Token stored in httpOnly cookie
4. Cookie automatically sent with requests
5. Backend verifies token on protected routes

## Resources

- Next.js Docs: https://nextjs.org/docs
- Express Docs: https://expressjs.com
- MongoDB Docs: https://docs.mongodb.com
- Mongoose Docs: https://mongoosejs.com

## Support

For detailed setup instructions, see `SETUP.md`

**Happy learning! 🚀**
