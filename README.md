This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Project Overview

This project is a web application built with Next.js, designed to showcase a modern user interface with authentication features. It includes a landing page with various sections (Hero, Features, Pricing, Testimonials) and user-specific pages like login and profile management.

## Features

-   **User Authentication:** Secure login and user profile management.
-   **Responsive Design:** Optimized for various screen sizes using Tailwind CSS.
-   **Dynamic Content:** Components for showcasing product features, pricing plans, and customer testimonials.
-   **API Integration:** Uses Axios for seamless communication with backend services.

## Technologies Used

-   **Framework:** Next.js (React)
-   **Styling:** Tailwind CSS
-   **State Management:** React Hooks (`useState`, `useEffect`)
-   **Routing:** Next.js Router
-   **HTTP Client:** Axios
-   **Language:** TypeScript

## Authentication Flow

This project implements a robust authentication flow using JWT (JSON Web Tokens) with `localStorage` for storage and Axios for API communication.

### 1. Token Management

-   **Storage:** Access and refresh tokens, along with basic user data, are securely stored in the browser's `localStorage`.
-   **Retrieval/Clearing:** Utility functions (`getAccessToken`, `getRefreshToken`, `clearTokens`) are provided in `utils/auth.ts` to manage these tokens.

### 2. User Login

-   The `login` function in `utils/auth.ts` sends user credentials to the backend.
-   Upon successful authentication, the server returns an access token (for short-term authentication) and a refresh token (for long-term session maintenance).
-   These tokens are then stored locally, and the user's profile is fetched and cached.

### 3. Authenticated API Requests

-   An Axios interceptor (configured in `utils/axios.ts`) automatically attaches the `accessToken` to the `Authorization` header of every outgoing request as a Bearer token. This ensures that all API calls are authenticated.

### 4. Automatic Token Refresh

-   If an API request returns a `401 Unauthorized` status (indicating an expired access token), another Axios response interceptor is triggered.
-   This interceptor uses the `refreshToken` to request a new `access_token` from a dedicated `/refresh-token` endpoint.
-   **Request Queueing:** While a token refresh is in progress, any subsequent `401` requests are paused and added to a queue. Once new tokens are obtained, these queued requests are automatically retried with the updated `accessToken`.
-   **Session Expiration:** If the `refreshToken` is also invalid or absent, all local tokens are cleared, and the user is redirected to the login page to re-authenticate.

This mechanism provides a seamless user experience by automatically handling token expiration and renewal in the background.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
