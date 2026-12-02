# Homely Hub

Homely Hub is a React web application for discovering short-term stays and managing guest and host activity.

![Homely Hub property browsing page](public/readme/wsa-homelyhub-app-screenshot.jpg)

## Features

- Browse and search property listings with filters
- View listing details and location information
- Create an account, sign in, and manage a profile
- Manage bookings and payments
- Add and manage accommodation listings

The app uses a backend API for authentication, listings, bookings, accommodation, and payment operations.

## Tech stack

- React 18
- Vite
- Redux Toolkit and React Redux
- React Router
- Axios
- Ant Design, Leaflet, and other UI libraries

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Access to a compatible Homely Hub backend API

### Install and run

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` before starting the app (in PowerShell, run `Copy-Item .env.example .env`).
Then set `VITE_API_URL` in `.env` to the base URL of your backend API. For example:

```env
VITE_API_URL=http://localhost:5000/api
```

The application has a deployed API URL as a fallback, but account, booking, and payment features depend on that backend being available.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
homely-hub/
├── public/                 # Static assets served as-is
│   ├── assets/             # App images and logos
│   └── readme/             # README screenshots
├── src/
│   ├── components/         # UI grouped by feature
│   ├── store/              # Redux store, actions, and slices
│   ├── utils/              # Shared utilities, including API client
│   ├── App.jsx              # Routes and authentication checks
│   └── main.jsx             # React entry point
├── .env.example            # Example local API configuration
├── index.html
├── package.json
└── vite.config.js
```

## Deployment

The project includes a Vercel configuration. Set `VITE_API_URL` in the deployment environment to the backend API base URL before deploying.
