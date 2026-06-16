# Job Tracker Frontend - API Integration Guide

## Overview

This Job Tracker frontend is built with Next.js 16, TypeScript, and React. It's designed to work with a separate Node.js/Express backend API. This guide explains how to configure the frontend to connect to your backend.

## Configuration

### Setting the API Base URL

The frontend communicates with your backend through the `NEXT_PUBLIC_API_URL` environment variable. This is defined in `lib/constants.ts`:

```typescript
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
```

By default, it expects your backend to run on `http://localhost:3001`. You can override this:

**For development (local):**
Create a `.env.local` file in the project root:
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**For production (Vercel):**
Set the environment variable in your Vercel project settings:
```
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

## Expected Backend API Endpoints

Your backend needs to implement these endpoints:

### Authentication Endpoints

#### POST `/auth/signup`
Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe" // optional
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-06-16T10:00:00Z"
  }
}
```

#### POST `/auth/login`
Authenticate a user and return JWT token.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
Same as signup response.

#### POST `/auth/logout`
Logout the current user (optional - frontend clears token).

**Headers:** `Authorization: Bearer {token}`

#### GET `/auth/me`
Get the current authenticated user.

**Headers:** `Authorization: Bearer {token}`

**Response:**
```json
{
  "id": "user_id",
  "email": "user@example.com",
  "name": "John Doe",
  "createdAt": "2024-06-16T10:00:00Z"
}
```

### Job Applications Endpoints

#### GET `/applications`
Fetch all job applications for the authenticated user.

**Headers:** `Authorization: Bearer {token}`

**Response:**
```json
[
  {
    "id": "app_id",
    "userId": "user_id",
    "company": "Google",
    "position": "Senior Software Engineer",
    "jobUrl": "https://example.com/job",
    "applicationDate": "2024-06-15",
    "status": "applied",
    "salary": "$150k - $200k",
    "notes": "Great company, interested in their ML team",
    "interviewDates": [],
    "createdAt": "2024-06-16T10:00:00Z",
    "updatedAt": "2024-06-16T10:00:00Z"
  }
]
```

#### GET `/applications/:id`
Fetch a single application by ID.

**Headers:** `Authorization: Bearer {token}`

**Response:** Single application object (same structure as above).

#### POST `/applications`
Create a new job application.

**Headers:** `Authorization: Bearer {token}`

**Request:**
```json
{
  "company": "Google",
  "position": "Senior Software Engineer",
  "jobUrl": "https://example.com/job",
  "applicationDate": "2024-06-15",
  "status": "applied",
  "salary": "$150k - $200k",
  "notes": "Great company",
  "interviewDates": []
}
```

**Response:** Created application object with `id`, `userId`, `createdAt`, and `updatedAt`.

#### PUT `/applications/:id`
Update an existing application.

**Headers:** `Authorization: Bearer {token}`

**Request:** Any fields to update (same as POST body, all optional).

**Response:** Updated application object.

#### DELETE `/applications/:id`
Delete an application.

**Headers:** `Authorization: Bearer {token}`

**Response:** `204 No Content` or `{}`

## Authentication Flow

1. User signs up/logs in → Backend returns JWT token
2. Frontend stores JWT in `localStorage` as `auth_token`
3. All subsequent requests include token in `Authorization: Bearer {token}` header
4. On app load, frontend fetches `/auth/me` to verify token is valid
5. If token is invalid/expired, user is redirected to login

## Frontend Architecture

### Key Files

- **`lib/api.ts`** - API client with all endpoints and token management
- **`context/AuthContext.tsx`** - Global auth state (user, isLoading, login, logout)
- **`hooks/useApplications.ts`** - Custom hook for application CRUD operations
- **`app/(protected)/`** - Protected routes (require authentication)
- **`app/auth/`** - Public auth routes (login, signup)

### Using the API Client

The `apiClient` from `lib/api.ts` handles:
- Adding auth token to requests automatically
- Error handling
- Token storage/retrieval

Example usage:
```typescript
import { apiClient } from '@/lib/api'

// Login
const response = await apiClient.login(email, password)
apiClient.setToken(response.token) // Stores token

// Get applications
const apps = await apiClient.getApplications()

// Create application
const newApp = await apiClient.createApplication({
  company: 'Google',
  position: 'Engineer',
  // ... other fields
})
```

## Error Handling

The frontend handles these HTTP status codes:

- **200-299** - Success
- **400** - Bad request (validation error)
- **401** - Unauthorized (invalid token, user not logged in)
- **403** - Forbidden (user doesn't have access)
- **404** - Not found
- **500** - Server error

Errors are displayed to users in the UI. Make sure your backend returns meaningful error messages.

## CORS Configuration

Your backend needs to allow requests from the frontend domain(s):

**For development:**
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000', // Frontend development URL
  credentials: true
}));
```

**For production:**
```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```

## TypeScript Interfaces

All data types are defined in `types/index.ts`. Use these for type-safe backend integration:

```typescript
export interface JobApplication {
  id: string
  userId: string
  company: string
  position: string
  jobUrl?: string
  applicationDate: string
  status: ApplicationStatus
  salary?: string
  notes?: string
  interviewDates?: string[]
  createdAt: string
  updatedAt: string
}

export type ApplicationStatus = 
  | 'applied'
  | 'interviewing'
  | 'offer'
  | 'rejected'
  | 'withdrawn'
```

## Quick Start Checklist

- [ ] Set `NEXT_PUBLIC_API_URL` environment variable
- [ ] Implement auth endpoints (signup, login, logout, me)
- [ ] Implement application CRUD endpoints
- [ ] Enable CORS in backend
- [ ] Return correct response formats (match examples above)
- [ ] Test login flow in the app
- [ ] Test application CRUD operations

## Troubleshooting

### "API Error: Failed to fetch"
- Check if your backend is running
- Verify `NEXT_PUBLIC_API_URL` is set correctly
- Check CORS configuration

### "Unauthorized" error
- Verify JWT token is being sent in `Authorization` header
- Check if token is valid and not expired
- Ensure `/auth/me` endpoint is working

### Application data not loading
- Verify `/applications` endpoint returns correct format
- Check network tab in browser dev tools
- Make sure user is authenticated

## Frontend Features

The frontend includes:

- ✅ User authentication (signup/login)
- ✅ Protected routes (requires login)
- ✅ Dashboard with stats and recent applications
- ✅ Full CRUD for job applications
- ✅ Search and filter applications
- ✅ Status tracking (applied, interviewing, offer, rejected, withdrawn)
- ✅ Dark theme UI
- ✅ Responsive design
- ✅ Form validation
- ✅ Error handling

Once you've configured the API endpoints, the app is ready to use!
