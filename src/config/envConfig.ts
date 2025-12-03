export const config = {
  backend: {
    baseUrl: process.env.NEXT_PUBLIC_BASE_API_URL || "http://localhost:5000/api/v1",
  },
  frontend: {
    baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  },
  token: {
    secure: process.env.NODE_ENV === "production",
    accessHttpOnly: true,
    accessMaxAge: 15 * 60, // 15 minutes in seconds
    refreshHttpOnly: true,
    refreshMaxAge: 7 * 24 * 60 * 60, // 7 days in seconds
  },
};

