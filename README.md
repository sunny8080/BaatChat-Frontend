# BaatChat Frontend

BaatChat is a full-stack real-time chat application with a React frontend and Node.js backend. It supports personal and group messaging, authentication, online presence, notifications, and profile and chat management. The frontend provides the interactive chat experience, while the backend exposes REST APIs and Socket.IO events for live messages, typing, presence, unread counts, and message status. MongoDB stores users, chats, memberships, and messages.

The frontend includes a public landing experience, authentication pages, password recovery, policy pages, and a protected chat dashboard. Inside the chat workspace, users can manage conversations, discover users and friends, view profile/settings panels, open shared file and call sections, and receive browser notifications. The app communicates with the backend through REST APIs for account and chat data, Socket.IO for live updates, Firebase for notification support, and Google OAuth for social sign-in.

The project is organized around reusable components, route guards for public/private pages, typed API interfaces, Zustand stores for client-side chat state, and TanStack Query for server state. It is optimized for Vercel deployment while remaining easy to run locally with Vite.

## Project links

- Production app: https://baatchat.online/
- Full-stack repository: https://github.com/sunny8080/BaatChat
- Frontend repository: https://github.com/sunny8080/BaatChat-Frontend
- Backend repository: https://github.com/sunny8080/BaatChat-Backend
- API documentation: https://documenter.getpostman.com/view/19721099/2sBY4Jv2K2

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

### 1. Clone the repository and move into the frontend app:

```bash
git clone https://github.com/sunny8080/BaatChat-frontend.git BaatChat-frontend
cd BaatChat-frontend
```

If you are using the full-stack repository:

```bash
git clone --recurse-submodules https://github.com/sunny8080/BaatChat.git
cd BaatChat/frontend
```

### 2. Install dependencies:

```bash
npm install
```

Create a `.env` file from the sample env (.env.example) file in the `frontend` directory and configure the required values as mentioned in .env.example.

### 3. Start the development server:

```bash
npm run dev
```

The app runs on the Vite dev server, usually at `http://localhost:5173/`.

## Run the frontend with Docker

These commands run only the frontend. To start the full stack, use the root [README](../README.md).

### Development with hot reload

1. Create the frontend environment file:

   ```bash
   cp .env.example .env
   ```

2. Set `VITE_BED_URL` and `VITE_BED_API_URL` to the backend URL reachable by your browser. For the root development compose setup, these are `http://localhost:5001` and `http://localhost:5001/api/v1`.
3. Start the frontend from this directory:

   ```bash
   docker compose -f docker-compose.dev.yml up --build
   ```

Open `http://localhost:5173`. Stop with `Ctrl+C`; add `-d` to run in the background and use `docker compose -f docker-compose.dev.yml down` to stop it.

### Production build

Create `.env` from `.env.example` and set the `VITE_*` values for the production frontend, especially `VITE_BED_URL`, `VITE_BED_API_URL`, and `VITE_FED_URL`. These values are embedded in the frontend at image build time.

```
docker compose build
```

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

## Available scripts

- `npm run dev` — start the Vite development server
- `npm run build` — type-check and build the production app
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build locally
- `npm run test` — run the Vitest test suite once
- `npm run test:watch` — run Vitest in watch mode
- `npm run test:coverage` — run Vitest and generate a coverage report
