# BaatChat Frontend

BaatChat is a real-time chat application, This repo is supporting it's frontend UI view built with React, TypeScript, Vite, Socket.IO, and modern state/data tooling.

The frontend includes a public landing experience, authentication pages, password recovery, policy pages, and a protected chat dashboard. Inside the chat workspace, users can manage conversations, discover users and friends, view profile/settings panels, open shared file and call sections, and receive browser notifications. The app communicates with the backend through REST APIs for account and chat data, Socket.IO for live updates, Firebase for notification support, and Google OAuth for social sign-in.

The project is organized around reusable components, route guards for public/private pages, typed API interfaces, Zustand stores for client-side chat state, and TanStack Query for server state. It is optimized for Vercel deployment while remaining easy to run locally with Vite.

## GitHub Repositories

- Full-stack monorepo: https://github.com/sunny8080/BaatChat
- Frontend: https://github.com/sunny8080/BaatChat-Frontend
- Backend: https://github.com/sunny8080/BaatChat-Backend
- API Postman documentation: https://documenter.getpostman.com/view/19721099/2sBY4Jv2K2

## Live URL:

Production app: https://baatchat.online/

## Tech Stack

- React 19 with TypeScript
- Vite 8
- React Router
- TanStack Query
- Zustand
- Socket.IO client
- Axios
- Tailwind CSS 4 and Sass
- React Hook Form with Zod validation
- Firebase and Google OAuth
- Vercel deployment

## Getting Started

Clone the repository and move into the frontend app:

```bash
git clone <repository-url>
cd BaatChat/frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file from the sample env (.env.example) file in the `frontend` directory and configure the required values as mentioned in .env.example.

Start the development server:

```bash
npm run dev
```

The app runs on the Vite dev server, usually at `http://localhost:5173/`.

## Project Structure

```text
frontend/
├── public/              # Static assets and PWA metadata served as-is
├── src/
│   ├── assets/          # Images, logos, social icons, and tech icons
│   ├── components/      # Reusable UI and feature components
│   ├── context/         # React context providers
│   ├── data/            # Static app data
│   ├── firebase/        # Firebase configuration and helpers
│   ├── hooks/           # Custom React hooks
│   ├── interfaces/      # TypeScript interfaces
│   ├── pages/           # Route-level page components
│   ├── services/        # API and external service calls
│   ├── socket/          # Socket client setup
│   ├── tanstack/        # TanStack Query setup
│   ├── types/           # Shared TypeScript types
│   ├── utils/           # Shared utility functions
│   ├── zustand/         # Zustand stores
│   ├── App.tsx          # App shell
│   ├── AppRoutes.tsx    # Route definitions
│   └── main.tsx         # React entry point
├── index.html           # Vite HTML entry
├── package.json         # Dependencies and npm scripts
├── tsconfig*.json       # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## Available Scripts

- `npm run dev` - start the local development server.
- `npm run build` - type-check and build the production app.
- `npm run lint` - run ESLint.
- `npm run preview` - preview the production build locally.

## Future Scope

- Audio calls
- Video calls
- Dedicated files section
- Reply to a message
- Message reactions

## Last Updated

July 6, 2026
