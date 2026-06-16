# Job Tracker - Full Stack Job Application Manager

A modern, full-stack job application tracker built with Next.js, React, TypeScript, and Tailwind CSS. Track all your job applications in one organized place.

![Login Page](./docs/login-screenshot.png)

## Features

✨ **Complete Job Tracking System**
- Sign up and login with email/password
- Track all job applications in one dashboard
- Monitor application status (applied, interviewing, offer, rejected, withdrawn)
- Store job details: company, position, URL, salary, notes
- Search and filter applications by status or keywords
- View detailed application information
- Edit or delete applications anytime
- User-friendly dark theme UI

## Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and set your API endpoint

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Configuration

### API Connection

The frontend expects a Node.js/Express backend. Configure the API endpoint:

**`.env.local`:**
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

See `API_INTEGRATION_GUIDE.md` for required API endpoints.

## Project Structure

```
├── app/                          # Next.js app router
│   ├── auth/                    # Login/signup pages
│   ├── (protected)/             # Protected routes (require auth)
│   │   ├── dashboard/           # Main dashboard
│   │   ├── applications/        # Application management
│   │   └── settings/            # User settings
│   └── page.tsx                 # Root page
├── components/                   # React components
│   ├── navigation/              # Sidebar navigation
│   ├── applications/            # Application components
│   ├── dashboard/               # Dashboard components
│   └── StatusBadge.tsx          # Status badge
├── context/                     # React Context
│   └── AuthContext.tsx          # Auth state
├── hooks/                       # Custom React hooks
│   └── useApplications.ts       # Applications hook
├── lib/
│   ├── api.ts                   # API client
│   ├── constants.ts             # Constants
│   └── utils.ts                 # Utilities
├── types/                       # TypeScript types
│   └── index.ts                 # Type definitions
└── public/                      # Static assets
```

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 |
| **Language** | TypeScript |
| **UI Library** | React 19 |
| **Styling** | Tailwind CSS v4 |
| **Icons** | Lucide React |
| **State** | React Context + Hooks |
| **Package Manager** | pnpm |

## Key Pages

### Authentication
- **Login** (`/auth/login`) - User login
- **Signup** (`/auth/signup`) - User registration

### Main App
- **Dashboard** (`/dashboard`) - Overview and stats
- **Applications** (`/applications`) - List with search/filter
- **Application Detail** (`/applications/:id`) - View details
- **Edit Application** (`/applications/:id/edit`) - Update application
- **New Application** (`/applications/new`) - Create new
- **Settings** (`/settings`) - User settings and logout

## Development

### Build
```bash
pnpm build
```

### Production Start
```bash
pnpm start
```

### Lint
```bash
pnpm lint
```

## API Endpoints Required

Your backend should implement:

**Auth:**
- `POST /auth/signup` - Register user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

**Applications:**
- `GET /applications` - List all
- `GET /applications/:id` - Get one
- `POST /applications` - Create
- `PUT /applications/:id` - Update
- `DELETE /applications/:id` - Delete

See `API_INTEGRATION_GUIDE.md` for detailed specs.

## Deployment

### Deploy to Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Import in Vercel and set environment variable
NEXT_PUBLIC_API_URL=https://your-api.com
```

### Deploy Elsewhere

1. Build: `pnpm build`
2. Start: `pnpm start`
3. Set environment variables for your platform
4. Point domain to the server

## Component Documentation

### Core Components

#### `AuthContext.tsx`
Global authentication state provider. Use `useAuth()` hook in components.

```tsx
const { user, isAuthenticated, login, signup, logout } = useAuth()
```

#### `useApplications.ts`
Custom hook for application CRUD operations.

```tsx
const { 
  applications, 
  createApplication, 
  updateApplication, 
  deleteApplication 
} = useApplications()
```

#### `ApplicationForm.tsx`
Reusable form for creating/editing applications.

#### `ApplicationCard.tsx`
Card component for displaying applications.

#### `StatusBadge.tsx`
Status tag with color coding.

## Styling

### Design System
- **Primary:** Blue (#3B82F6)
- **Background:** Slate-950 (#030712)
- **Surface:** Slate-900 (#111827)
- **Accent Colors:** Green (offer), Red (rejected), Purple (interviewing)

### Tailwind CSS
Uses Tailwind v4 with custom dark theme. All styling is utility-based.

## Performance

- ✅ Server-side rendering with Next.js
- ✅ Code splitting per route
- ✅ Optimized images and fonts
- ✅ Efficient API caching
- ✅ Minimal JavaScript bundle

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation
- Focus management
- Color contrast compliance

## Error Handling

All API errors are caught and displayed to users with helpful messages. Network errors, validation errors, and server errors are handled gracefully.

## Security

- ✅ JWT authentication
- ✅ Secure token storage (localStorage)
- ✅ HTTPS support
- ✅ CORS protection
- ✅ Input validation
- ✅ SQL injection protection (server-side)

## Future Enhancements

- [ ] Interview scheduling/notes
- [ ] Email notifications
- [ ] Export to CSV/PDF
- [ ] Analytics and insights
- [ ] Light/dark theme toggle
- [ ] Application templates
- [ ] Team collaboration
- [ ] Mobile app (React Native)

## Troubleshooting

### "API Error: Failed to fetch"
- Ensure backend is running
- Check `NEXT_PUBLIC_API_URL` is correct
- Verify backend CORS settings

### "Unauthorized" error
- Verify token is stored correctly
- Check if token expired
- Try logging in again

### Applications not showing
- Ensure `/applications` endpoint works
- Check user is authenticated
- Verify API response format

## Support

For issues or questions:
1. Check `API_INTEGRATION_GUIDE.md` for backend setup
2. Review `PROJECT_SUMMARY.md` for architecture
3. Check browser console for errors
4. Verify backend logs

## License

MIT License - feel free to use this project as a base for your own.

## Getting Help

- **API Integration:** See `API_INTEGRATION_GUIDE.md`
- **Project Architecture:** See `PROJECT_SUMMARY.md`
- **Component Guide:** Check component JSDoc comments
- **TypeScript Types:** See `types/index.ts`

---

**Build with ❤️ using Next.js, React, and TypeScript**

Start tracking your job applications now! 🚀
