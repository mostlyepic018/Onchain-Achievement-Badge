# Deployment Guide — Frontend (Vercel) + Backend (Render)

This guide walks through a minimal deployment strategy.

## Frontend — Vercel (static)
1. Push your repo to GitHub.
2. On Vercel, click "New Project" and import the repo.
3. Set Build & Output Settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Set Environment Variables in Vercel:
   - `VITE_CONTRACT_ADDRESS` — your contract address
5. Deploy.

## Backend — Render (web service)
1. Create a new Web Service on Render and connect your GitHub repo.
2. Build Command: `npm run build`
3. Start Command: `node dist/index.js` (or your server entry)
4. Set Environment Variables:
   - `SERVER_RPC_URL` — e.g., `https://sepolia.base.org`
   - `PORT` — usually 10000+ assigned by Render
5. Deploy and attach domain.

Notes
- You can also host both frontend & server on Vercel using serverless functions if you adapt the server to Vercel's serverless model.
- For the most reliable blockchain access, use a paid RPC provider (Alchemy/QuickNode) and set `SERVER_RPC_URL` to that endpoint.
