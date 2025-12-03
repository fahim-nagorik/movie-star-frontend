# Movie Star Frontend 🎬

Frontend application for Movie Star - A movie renting website built with Next.js.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

## Project Structure

```
frontend/
├── src/
│   └── app/                 # Next.js App Router
│       ├── layout.tsx       # Root layout
│       ├── page.tsx         # Home page
│       └── globals.css      # Global styles
├── public/                  # Static assets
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

2. Start the development server:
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

- **App Router** - Next.js 16 App Router for routing
- **TypeScript** - Full TypeScript support
- **Tailwind CSS** - Modern utility-first CSS
- **ESLint** - Code quality and consistency

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial

## Project Structure

The project uses the App Router pattern introduced in Next.js 13+:
- `src/app/` - Contains all routes and layouts
- `src/app/layout.tsx` - Root layout component
- `src/app/page.tsx` - Home page component

## Styling

This project uses Tailwind CSS for styling. Global styles are defined in `src/app/globals.css`.

## Next Steps

1. Set up API integration with the backend
2. Create movie listing pages
3. Implement user authentication
4. Add movie rental functionality
5. Build user dashboard
