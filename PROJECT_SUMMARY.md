# Job Tracker - Frontend Project Summary

## Project Overview

A fully functional job application tracker built with Next.js 16, TypeScript, React 19, and Tailwind CSS. The app helps users organize and monitor their job search progress.

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Icons:** Lucide React
- **Package Manager:** pnpm
- **Node Version:** 18+

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout with AuthProvider
│   ├── page.tsx                   # Landing page (redirects to dashboard or login)
│   ├── auth/
│   │   ├── login/page.tsx         # Login page
│   │   └── signup/page.tsx        # Signup page
│   └── (protected)/               # Protected routes (require auth)
│       ├── layout.tsx             # Protected layout with sidebar
│       ├── dashboard/page.tsx     # Dashboard with stats
│       ├── applications/
│       │   ├── page.tsx           # List applications with filter/search
│       │   ├── new/page.tsx       # Create new application
│       │   └── [id]/
│       │       ├── page.tsx       # View application details
│       │       └── edit/page.tsx  # Edit application
│       └── settings/page.tsx      # User settings
├── components/
│   ├── navigation/
│   │   └── Sidebar.tsx            # App sidebar navigation
│   ├── applications/
│   │   ├── ApplicationCard.tsx    # Application card component
│   │   └── ApplicationForm.tsx    # Reusable form for create/edit
│   ├── dashboard/
│   │   └── StatsCard.tsx          # Stats card component
│   └── StatusBadge.tsx            # Status badge component
├── context/
│   └── AuthContext.tsx            # Global auth state
├── hooks/
│   └── useApplications.ts         # Applications CRUD hook
├── lib/
│   ├── api.ts                     # API client
│   ├── constants.ts               # Constants (status colors, API URL)
│   └── utils.ts                   # Utility functions
├── types/
│   └── index.ts                   # TypeScript interfaces
└── globals.css                    # Global styles
```

## Key Features

### Authentication
- Sign up with email/password
- Login and persist session
- Auto-logout on token expiry
- Protected routes

### Application Tracking
- Create, read, update, delete applications
- Track application status (applied, interviewing, offer, rejected, withdrawn)
- Store job details (company, position, URL, salary, date)
- Add notes to applications
- Search and filter applications

### Dashboard
- Overview statistics (total, applied, interviewing, offers, rejected)
- Recent applications list
- Quick action to add new application

### UI/UX
- Dark theme (slate-950 background, blue accents)
- Responsive design (mobile, tablet, desktop)
- Accessible form inputs
- Loading states
- Error handling and messages
- Smooth navigation

## Getting Started

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Configure API
Create `.env.local` file:
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Replace `3001` with your backend port.

### 3. Run Development Server
```bash
pnpm dev
```

Open `http://localhost:3000` in your browser.

### 4. Build for Production
```bash
pnpm build
pnpm start
```

## Authentication & API

The frontend communicates with a Node.js/Express backend API. See `API_INTEGRATION_GUIDE.md` for:
- Required API endpoints
- Authentication flow
- Expected response formats
- Error handling

## Component Architecture

### Page Components
- `LoginPage` - Email/password login form
- `SignupPage` - User registration form
- `DashboardPage` - Stats and recent activity
- `ApplicationsPage` - List with search/filter
- `ApplicationDetailPage` - View application details
- `EditApplicationPage` - Update application
- `SettingsPage` - User settings and logout

### Layout Components
- `RootLayout` - Sets up AuthProvider
- `ProtectedLayout` - Routes requiring auth, renders Sidebar
- `Sidebar` - Navigation menu and logout button

### Feature Components
- `ApplicationCard` - Displays individual application
- `ApplicationForm` - Shared form for create/edit
- `StatusBadge` - Status tag with colors
- `StatsCard` - Dashboard stat card

## State Management

### Auth State (Context)
- `useAuth()` hook provides: `user`, `isAuthenticated`, `login()`, `signup()`, `logout()`, `isLoading`, `error`

### Application State (Hooks)
- `useApplications()` hook provides CRUD operations and filtering

### Persistence
- Auth token stored in `localStorage` as `auth_token`
- Fetched on app load to restore session

## Styling

### Design System
- **Primary Color:** Blue (#3B82F6)
- **Background:** Slate-950 (#030712)
- **Cards/Surface:** Slate-900 (#111827)
- **Text:** Slate-100 for body, white for headings
- **Borders:** Slate-800 (#1f2937)

### Status Colors
- Applied: Blue
- Interviewing: Purple
- Offer: Green
- Rejected: Red
- Withdrawn: Gray

### Typography
- Fonts: Geist (sans) and Geist Mono
- Responsive text sizing with Tailwind utilities
- Proper contrast ratios for accessibility

## Performance Optimizations

- Server-side rendering with Next.js
- Code splitting for routes
- Image optimization
- CSS optimization with Tailwind
- Efficient API calls with proper caching

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Development Workflow

### Adding a New Page
1. Create folder under `app/` or `app/(protected)/`
2. Add `page.tsx` with your component
3. Use existing components (form, cards, etc.)
4. Add navigation link in Sidebar if needed

### Adding a New Component
1. Create file in `components/` with appropriate folder
2. Use TypeScript interfaces from `types/`
3. Style with Tailwind CSS classes
4. Export and use in pages

### API Integration
1. Add method to `apiClient` in `lib/api.ts`
2. Update types in `types/index.ts` if needed
3. Use in component with `apiClient.methodName()`

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Set `NEXT_PUBLIC_API_URL` environment variable
4. Deploy

### Other Platforms
- Build: `pnpm build`
- Start: `pnpm start`
- Port: `3000` (configurable)

## Environment Variables

| Variable | Purpose | Default |
|----------|---------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API endpoint | `http://localhost:3001` |

## Troubleshooting

### Blank page after login
- Check if backend API is running
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check browser console for errors

### Applications not loading
- Ensure `/applications` endpoint exists
- Check authentication token is valid
- Verify backend returns correct format

### Form submission fails
- Check API endpoint URL
- Verify request body format
- Check error message displayed

## Next Steps

1. **Set up backend API** with required endpoints (see `API_INTEGRATION_GUIDE.md`)
2. **Test authentication flow** - signup, login, logout
3. **Test CRUD operations** - create, read, update, delete applications
4. **Deploy** to Vercel or your preferred platform
5. **Monitor** and improve based on user feedback

## File Sizes

- Next.js: ~100KB gzipped
- React: ~40KB gzipped
- Tailwind CSS: ~20KB gzipped
- Total initial load: ~160KB

## Code Quality

- ✅ TypeScript for type safety
- ✅ ESLint configured
- ✅ Proper error handling
- ✅ Loading and error states
- ✅ Accessible HTML/forms
- ✅ Responsive design
- ✅ Component composition

## Future Enhancements

- Interview tracking/notes
- Email notifications
- Export applications to CSV/PDF
- Analytics dashboard
- Dark/light theme toggle
- Application templates
- Calendar integration
- Multiple user workspaces
- Mobile app (React Native)

---

**Happy job hunting! 🚀**
