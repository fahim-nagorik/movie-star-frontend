# Movie Star Frontend 🎬

Frontend application for Movie Star - A movie renting website built with Next.js.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - UI component library
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Zustand** - State management
- **Sonner** - Toast notifications
- **jwt-decode** - JWT token decoding
- **input-otp** - OTP input component
- **TanStack Query** - Data fetching and state management
- **next-themes** - Theme management (light/dark mode)
- **ESLint** - Code linting

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Authentication route group
│   │   │   ├── layout.tsx   # Auth pages layout with background
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── verify-email/
│   │   │   ├── verify-email-otp/
│   │   │   ├── forget-password/
│   │   │   ├── verify-otp/
│   │   │   └── reset-password/
│   │   ├── dashboard/       # Dashboard routes
│   │   │   ├── admin/       # Admin dashboard
│   │   │   │   ├── movies/  # Movie management
│   │   │   │   └── page.tsx # Admin dashboard home
│   │   │   └── user/        # User dashboard
│   │   ├── api/             # Next.js API routes
│   │   │   └── admin/       # Admin API routes (proxy)
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── modules/
│   │   │   ├── auth/        # Authentication components
│   │   │   └── dashboard/   # Dashboard components
│   │   │       └── admin/   # Admin dashboard components
│   │   ├── shared/          # Shared components (Navbar, Footer, etc.)
│   │   └── ui/              # shadcn/ui components
│   ├── services/
│   │   ├── auth/            # Authentication services
│   │   └── admin/           # Admin services
│   ├── hooks/
│   │   ├── queries/         # TanStack Query hooks
│   │   │   ├── base/        # Base query hooks
│   │   │   └── useAdminMovieQuery.ts
│   │   └── useHydrateUser.ts # User hydration hook
│   ├── stores/              # Zustand stores
│   ├── schemas/             # Zod validation schemas
│   ├── config/              # Configuration files
│   └── types/               # TypeScript types
├── public/
│   └── auth.webp            # Background image for auth pages
├── .eslintrc.json          # ESLint configuration
├── next.config.ts          # Next.js configuration
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (install with: `npm install -g pnpm`)

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Set up environment variables:
Create a `.env.local` file in the `frontend` directory by copying `.env.example`:
```bash
cp .env.example .env.local
```
Then edit `.env.local` and fill in your actual values. See `.env.example` for all required variables:

3. Start the development server:
```bash
pnpm dev
```

The frontend will be running on `http://localhost:3000`

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Default Admin Credentials

After running the backend seed script (`npm run prisma:seed`), you can login with:
- **Email**: `admin@nagorik.com`
- **Password**: `111111`
- **Role**: ADMIN
- **Email Status**: Verified

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Features

### Authentication
- **User Registration** - Register with email, name, and password
- **User Login** - Login with email and password with role-based redirection
- **Email Verification** - OTP-based email verification
- **Password Reset** - Forget password flow with OTP verification
- **JWT Authentication** - Access and refresh token management
- **Protected Routes** - Automatic route protection via middleware
- **Session Management** - Cookie-based token storage
- **Auth Page Protection** - Prevents logged-in users from accessing login/register pages
- **Role-Based Routing** - Admin users redirected to admin dashboard, regular users to user dashboard

### UI/UX
- **Glassmorphism Design** - Modern frosted glass effect on auth pages
- **Theme System** - Light/dark mode toggle (not available on auth pages)
- **Responsive Design** - Mobile-first responsive layout
- **Form Validation** - Real-time validation with Zod and React Hook Form
- **Toast Notifications** - User feedback with Sonner
- **Loading States** - Visual feedback during async operations
- **Debounced Search** - Optimized search with 500ms debounce delay

### Admin Dashboard
- **Movie Management** - Full CRUD operations for movies
- **Movie List** - Paginated movie listing with search functionality
- **Movie Form** - Create and edit movies with validation
- **Image Upload** - Support for poster image uploads via Cloudinary
- **Role-Based Access** - Admin-only access with automatic redirects
- **Theme Support** - Theme toggle in admin dashboard

### Home Page
- **Banner Carousel** - Featured movies carousel
- **Trending Section** - Trending movies display
- **Top Rated Section** - Top rated movies
- **Recommended Section** - Recommended movies
- **Movie Cards** - Responsive movie cards with poster images

### Technical
- **App Router** - Next.js 16 App Router for routing
- **TypeScript** - Full TypeScript support
- **Tailwind CSS v4** - Modern utility-first CSS
- **shadcn/ui** - Accessible UI components
- **TanStack Query** - Data fetching, caching, and state management
- **Server Actions** - Secure server-side authentication
- **Next.js API Routes** - Proxy routes for authenticated requests
- **Image Optimization** - Next.js Image component with Cloudinary support
- **ESLint** - Code quality and consistency

## Authentication Flow

### Registration Flow
1. User fills registration form (name, email, password)
2. On success, email is stored and user is redirected to verify email page
3. User must verify their email before they can access protected features

### Login Flow
1. User enters email and password
2. If email is not verified, user is redirected to `/verify-email` with email pre-filled
3. On success, receives access and refresh tokens (stored in cookies)
4. User role is determined from JWT token
5. Admin users are redirected to `/dashboard/admin/movies`
6. Regular users are redirected to `/dashboard/user`

### Email Verification Flow
1. User requests email verification
2. Receives OTP via email
3. Enters OTP to verify email
4. On success, redirects to login page

### Password Reset Flow
1. User requests password reset
2. Receives OTP via email
3. Verifies OTP
4. Sets new password
5. Redirects to login page

## Cookie Management

Authentication tokens are stored in HTTP-only cookies:
- `_mvst_at_` - Access token (15 minutes expiry)
- `_mvst_rt_` - Refresh token (7 days expiry)

## Data Fetching

The application uses TanStack Query for data fetching:
- **Public Data** - Home page movie listings use TanStack Query
- **Admin Data** - Admin operations use TanStack Query with authenticated API routes
- **Caching** - Automatic caching and refetching
- **Optimistic Updates** - Immediate UI updates for better UX

## Theme System

The application supports light/dark mode:
- **Theme Toggle** - Available in navbar and admin sidebar
- **Persistent** - Theme preference is saved in localStorage
- **Not on Auth Pages** - Theme toggle is hidden on authentication pages
- **Theme-Aware Components** - All UI components adapt to theme changes

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [React Hook Form](https://react-hook-form.com/) - Form management
- [Zod](https://zod.dev/) - Schema validation
- [Zustand](https://zustand-demo.pmnd.rs/) - State management
