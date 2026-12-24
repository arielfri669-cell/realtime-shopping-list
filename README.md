# Realtime Shared Shopping List

A React and Node.js demo that synchronizes a shopping list between connected browsers using Socket.IO.

## Features and stack

Add, edit and remove items; mark purchases; filter the list; synchronize changes across connected clients and show connection state. Built with React 19, Vite, Tailwind CSS, Express 5 and Socket.IO, using components, shared context and a custom hook.

## Local setup (PowerShell)

Use Node.js 24. First terminal:

```powershell
cd server
npm ci
Copy-Item .env.example .env
npm start
```

Second terminal, starting at the repository root:

```powershell
cd client
npm ci
npm run dev -- --host 127.0.0.1
```

Open `http://localhost:5173` in two browser tabs. Use port 5173: the default allowed origin is exactly `http://localhost:5173`. The client currently connects to `http://localhost:8000`.

## Build

From `client/`, run `npm run build`.

## Demo limitations

One shared in-memory list; restarting the server clears all items. There are no accounts, private rooms or persistent storage. Do not use it for private or production data. Client/server URLs need configuration before deployment.

This preparation includes one client and server; the original local-client variant and backup remain untouched outside this copy. See `PORTFOLIO_STATUS.md` for validation results.

## Preview

![Application preview](docs/desktop.png)

Screenshots use synthetic demo data.

## Project context

Educational portfolio project. Preparation added setup documentation and verification; see `PORTFOLIO_STATUS.md` for the exact validation scope. This is a local demonstration, not a production deployment.
