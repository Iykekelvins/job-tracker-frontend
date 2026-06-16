# TanStack Query & Zustand Refactor Summary

## Overview
The Job Tracker app has been successfully refactored from Context API to a modern stack using **TanStack Query v5** for data fetching and mutations, and **Zustand** for state management with persistence.

## What Changed

### Dependencies Added
- `@tanstack/react-query`: ^5.101.0
- `zustand`: ^5.0.14

### Architecture Changes

#### 1. **State Management: Context API → Zustand**
- **Old**: `context/AuthContext.tsx` (Context API with provider)
- **New**: `store/authStore.ts` (Zustand store)
- **Benefits**:
  - Simpler, more lightweight state management
  - Built-in persistence to localStorage
  - No provider wrapping needed beyond QueryClientProvider
  - Automatic hydration on app load

#### 2. **Data Fetching: Manual Fetch → TanStack Query**
- **Old**: Manual async functions in `useApplications` hook
- **New**: Dedicated query hooks using TanStack Query
- **Benefits**:
  - Automatic caching and deduplication
  - Built-in loading, error, and success states
  - Automatic background refetching
  - Request deduplication (same query in flight)
  - DevTools integration available

#### 3. **API Client: Class-based → Function-based**
- **Old**: `ApiClient` class with instance methods
- **New**: Modular API functions in `lib/api.ts`
- **Benefits**:
  - Simpler, more functional approach
  - Better tree-shaking
  - Easier to test individual endpoints

## File Structure

### New Files Created
```
store/
  └── authStore.ts              # Zustand auth store with persistence
hooks/
  ├── useAuthQueries.ts         # Auth mutations (login, signup, logout)
  └── useApplicationQueries.ts  # Application queries and mutations
lib/
  ├── api.ts                    # Simplified API endpoints (refactored)
  └── queryClient.ts            # TanStack Query configuration
components/
  └── Providers.tsx             # QueryClientProvider wrapper
```

### Files Deleted
- `context/AuthContext.tsx` (replaced by Zustand store)
- `hooks/useApplications.ts` (replaced by useApplicationQueries)

### Files Updated
- `app/layout.tsx` - Added Providers component
- `app/(protected)/layout.tsx` - Uses Zustand store instead of Context
- `app/auth/login/page.tsx` - Uses useLogin hook
- `app/auth/signup/page.tsx` - Uses useSignup hook
- `app/(protected)/dashboard/page.tsx` - Uses useApplications query
- `app/(protected)/applications/page.tsx` - Uses useApplications query
- `app/(protected)/applications/new/page.tsx` - Uses useCreateApplication
- `app/(protected)/applications/[id]/page.tsx` - Uses useApplication + useDeleteApplication
- `app/(protected)/applications/[id]/edit/page.tsx` - Uses useApplication + useUpdateApplication
- `app/(protected)/settings/page.tsx` - Uses Zustand store
- `components/navigation/Sidebar.tsx` - Uses Zustand store + useLogout
- `app/page.tsx` - Uses Zustand store

## How to Use

### Authentication Store (Zustand)
```typescript
import { useAuthStore } from '@/store/authStore'

// In a component
const token = useAuthStore((state) => state.token)
const user = useAuthStore((state) => state.user)
const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
```

### Auth Queries (TanStack Query)
```typescript
import { useLogin, useSignup, useLogout, useMe } from '@/hooks/useAuthQueries'

// Login
const { mutate: login, isPending, error } = useLogin()
login({ email, password }, {
  onSuccess: () => { /* redirect */ },
  onError: (err) => { /* handle error */ }
})

// Signup
const { mutate: signup, isPending } = useSignup()

// Logout
const { mutate: logout, isPending } = useLogout()

// Get current user
const { data: user, isLoading } = useMe()
```

### Application Queries (TanStack Query)
```typescript
import { 
  useApplications,
  useApplication,
  useCreateApplication,
  useUpdateApplication,
  useDeleteApplication 
} from '@/hooks/useApplicationQueries'

// Fetch all applications
const { data: applications = [], isLoading } = useApplications()

// Fetch single application
const { data: application, isLoading } = useApplication(id)

// Create
const { mutate: createApplication, isPending } = useCreateApplication()
createApplication(data, {
  onSuccess: () => { /* redirect */ }
})

// Update
const { mutate: updateApplication, isPending } = useUpdateApplication()
updateApplication({ id, data }, {
  onSuccess: () => { /* redirect */ }
})

// Delete
const { mutate: deleteApplication, isPending } = useDeleteApplication()
deleteApplication(id, {
  onSuccess: () => { /* redirect */ }
})
```

## Query Client Configuration

Default settings in `lib/queryClient.ts`:
- **staleTime**: 5 minutes (cache duration)
- **gcTime**: 10 minutes (formerly cacheTime)
- **retry**: 1 attempt on failure
- **refetchOnWindowFocus**: false

## Token Handling

The API client automatically:
1. Reads the token from the Zustand store on each request
2. Adds it to the `Authorization: Bearer` header
3. Logs out the user (clears auth state) on 401 response
4. Doesn't include token for public endpoints (signup/login)

## Persistence

The Zustand auth store persists to localStorage automatically:
- Key: `auth-storage`
- Stored data: `{ token, user, isAuthenticated }`
- Automatically restored on app reload

## Benefits Summary

| Feature | Before | After |
|---------|--------|-------|
| State Management | Context API | Zustand |
| Data Fetching | Manual async | TanStack Query |
| Caching | Manual/localStorage | Built-in |
| Deduplication | Manual | Automatic |
| Persistence | Manual localStorage | Zustand built-in |
| API Style | Class-based | Function-based |
| Bundle Size | Larger | Smaller |
| DevTools Support | None | TanStack Query DevTools |

## Backend Integration

No changes needed on the backend. The API endpoints remain the same:
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/applications`
- `GET /api/applications/:id`
- `POST /api/applications`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`

Just ensure your API URL is set in the `NEXT_PUBLIC_API_URL` environment variable.

## Debugging

To use TanStack Query DevTools (optional):
```bash
pnpm add -D @tanstack/react-query-devtools
```

Then add to your Providers component:
```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
```

## Migration Notes

- All components have been updated to use the new hooks
- The authentication flow remains the same from a UX perspective
- Token persistence works exactly the same way (localStorage)
- All error handling and loading states are preserved
- Auto-logout on 401 errors is maintained

## Next Steps

1. Test the app with your backend API
2. Verify auth token persistence on page reload
3. Test login/logout flow
4. Test CRUD operations for applications
5. (Optional) Add TanStack Query DevTools for debugging
