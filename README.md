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
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── modules/
│   │   │   └── auth/        # Authentication components
│   │   ├── shared/          # Shared components (Navbar, Footer, etc.)
│   │   └── ui/              # shadcn/ui components
│   ├── services/
│   │   └── auth/            # Authentication services
│   ├── stores/              # Zustand stores
│   ├── schemas/             # Zod validation schemas
│   ├── config/              # Configuration files
│   └── proxy.ts             # Next.js proxy for route protection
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
Create a `.env.local` file in the `frontend` directory:
```env
NEXT_PUBLIC_BASE_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NODE_ENV=development
```

3. Start the development server:
```bash
pnpm dev
```

The frontend will be running on `http://localhost:3000`

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Features

### Authentication
- **User Registration** - Register with email, name, and password
- **User Login** - Login with email and password
- **Email Verification** - OTP-based email verification
- **Password Reset** - Forget password flow with OTP verification
- **JWT Authentication** - Access and refresh token management
- **Protected Routes** - Automatic route protection via proxy
- **Session Management** - Cookie-based token storage

### UI/UX
- **Glassmorphism Design** - Modern frosted glass effect on auth pages
- **Responsive Design** - Mobile-first responsive layout
- **Form Validation** - Real-time validation with Zod and React Hook Form
- **Toast Notifications** - User feedback with Sonner
- **Loading States** - Visual feedback during async operations

### Technical
- **App Router** - Next.js 16 App Router for routing
- **TypeScript** - Full TypeScript support
- **Tailwind CSS v4** - Modern utility-first CSS
- **shadcn/ui** - Accessible UI components
- **Server Actions** - Secure server-side authentication
- **ESLint** - Code quality and consistency

## Authentication Flow

### Registration Flow
1. User fills registration form (name, email, password)
2. On success, redirects to home page
3. Email verification can be done later

### Login Flow
1. User enters email and password
2. On success, receives access and refresh tokens (stored in cookies)
3. Redirects to home page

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

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [React Hook Form](https://react-hook-form.com/) - Form management
- [Zod](https://zod.dev/) - Schema validation
- [Zustand](https://zustand-demo.pmnd.rs/) - State management
