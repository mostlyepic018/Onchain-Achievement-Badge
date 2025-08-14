# ChainBadge

A minimal badge / soulbound NFT project (Base Sepolia testnet) — backend API + web frontend + NFT contract.

This README documents the project purpose, architecture, file/function map, workflows, deployment options, troubleshooting and improvement ideas so you can publish a neat GitHub repository.

---

## Table of contents
- Project overview
- Features
- Architecture & flowchart
- Files and functions (per-file explanation)
- Local development
- Environment variables
- Smart contract: guide and important functions
- How to deploy the smart contract
- How to deploy backend & frontend
- Troubleshooting & common issues
- Testing
- Security notes
- Roadmap & improvements
- License

---

## Project overview
ChainBadge issues non-transferable (soulbound) ERC-721 badges that point to IPFS metadata. The typical user flow:
- User connects wallet (MetaMask)
- User mints a badge (public mint or owner-minted)
- Badge metadata is stored on IPFS and tokenURI is recorded on-chain
- Backend optionally indexes events and exposes endpoints for frontend

Primary stack:
- Smart contract (Solidity, ERC-721 w/ URI storage, non-transferable logic)
- Frontend (React + Vite)
- Backend (Node/TypeScript Express)
- RPC: Base Sepolia (chain id 84532)
- IPFS (CID-based metadata)

---

## Features
- ERC-721 token with URI storage
- Soulbound / non-transferable enforcement
- One-badge-per-address limit
- IPFS metadata support for badge images and metadata
- Server-side event scanning (getLogs) with chunking to avoid RPC block-range limits
- Simple web UI to mint badges and view status

---

## Architecture & flowchart

High level:
- Browser (React) <--> Backend (Express/TS) <--> RPC Node (sepolia.base.org / provider) <--> Base Sepolia blockchain
- Browser <--> IPFS gateway (ipfs:// URIs)

Simple ASCII flow:

Wallet (MetaMask)
   |
   | user signs tx (mint)
   v
Frontend (Vite React)
   | (sends tx via wallet)
   v
Blockchain (Base Sepolia) <--- Backend may read events via RPC
   ^
   | emits Transfer / Mint events
   v
Backend (server/index.ts)
   - optional: chunked eth_getLogs helper to page through blocks
   - exposes APIs to fetch indexed data or to help front-end
   |
   v
IPFS (metadata stored by dev) -> tokenURI returned and stored in contract

---

## Files & functions (explanation / reference)

- `package.json`
  - scripts:
    - `npm run dev` - start dev server and frontend (tsx/vite)
    - `npm run build` - build frontend and bundle server for prod
    - `npm start` - run production server
  - dependencies: React, Vite, server libs

- `.env`
  - `VITE_CONTRACT_ADDRESS` - deployed Badge contract address (0x...)
  - `SERVER_RPC_URL` - RPC endpoint (e.g., https://sepolia.base.org)

- `server/index.ts`
  - Bootstraps the backend server (Express).
  - Registers API routes (see `server/routes.ts`).
  - Typical endpoints:
    - `POST /api/mint` (optional) — trigger a contract write if server holds owner key
    - `GET /api/badges` — list indexed badges (if implemented)

- `client/` (React application)
  - `src/main.tsx` — app bootstrap, wagmi/provider setup, wallet connectors
  - `src/pages/home.tsx` — main UI
  - `src/components/minting-card.tsx` — mint UI and interactions
  - `src/components/contract-info.tsx` — contract status & metadata display
  - `src/components/badge-gallery.tsx` — (optional) recent badges list
  - `src/lib/contracts.ts` — contract ABI and address constants
  - `src/lib/wagmi-config.ts` — chains & wallet connector setup

- `contracts/Badge.sol` (if present)
  - `mint(string tokenURI_)` — public mint, enforces one-per-address
  - `safeMint(address to, string uri)` — owner-only mint
  - `tokenURI(uint256 tokenId)` — returns metadata
  - Non-transferable behavior: overrides transfer hooks to prevent transfers

---

## Smart contract — important points & functions

- `mint(string tokenURI_)` — public mint: checks if sender already minted; creates token ID; sets tokenURI; marks address as minted.
- `safeMint(address to, string uri)` — admin-only: mint for a specific address.
- Non-transferable logic — override `_transfer` or relevant hooks to revert transfers.
- `nextId()` — read the next token id.

Store metadata JSON on IPFS. Example tokenURI: `ipfs://Qm.../metadata.json`.

Metadata JSON example:
```json
{
  "name": "Achievement Badge #1",
  "description": "Awarded for ...",
  "image": "ipfs://Qm.../badge.png",
  "attributes": []
}
```

---

## Local development (quick start)

1. Clone:
   - `git clone <repo-url>`
   - `cd ChainBadge`

2. Install:
   - `npm install`

3. Configure env:
   - Create `.env` in project root
   - Minimum vars:
     - `VITE_CONTRACT_ADDRESS=` (set after deployment)
     - `SERVER_RPC_URL=https://sepolia.base.org`

4. Start dev server:
   - `npm run dev`

5. Open app in browser:
   - By default Vite serves at `http://localhost:5173` (or printed in console)

---

## Environment variables

Add a `.env` file (example):

```
VITE_CONTRACT_ADDRESS=0xYourDeployedContractAddress
SERVER_RPC_URL=https://sepolia.base.org
# If server will sign txs (not recommended on client side), store private key safely:
# SERVER_OWNER_PRIVATE_KEY=0x...
```

Important: In Vite, env variable names that start with `VITE_` are exposed to client bundles. Do not put secrets in `VITE_` vars.

---

## Deploying the smart contract

**Option A — Remix (quick)**
- Open https://remix.ethereum.org
- New file `Badge.sol` — paste contract code
- Compiler >= 0.8.x
- Environment: Injected Provider (MetaMask) — switch MetaMask to Base Sepolia network (add custom network if needed)
- Deploy and copy the contract address. Put it in `.env` as `VITE_CONTRACT_ADDRESS`.

**Option B — Hardhat (recommended for repeatability)**
- Create `scripts/deploy.ts` with deploy logic
- Use network config for Base Sepolia in `hardhat.config.ts`:
  - `url: process.env.SERVER_RPC_URL || 'https://sepolia.base.org'`
  - `accounts: [process.env.DEPLOYER_PRIVATE_KEY]`
- Run: `npx hardhat run --network base-sepolia scripts/deploy.ts`
- Save deployed address in `.env` or frontend config

---

## Deploying backend & frontend

Frontend:
- Build: `npm run build`
- Host static dist on Vercel / Netlify / GitHub Pages / Cloudflare Pages
- Ensure `VITE_CONTRACT_ADDRESS` is set in deployment env variables

Backend:
- If server is a separate Node app:
  - Build & bundle server: included in `npm run build` if configured
  - Host on Render / Fly / Heroku or as serverless on Vercel (use serverless adapter)
  - Provide `SERVER_RPC_URL` and any DB/secret envs in host's dashboard

---

## Handling RPC limits (chunked getLogs)
Many free RPC endpoints (including freetier drpc) disallow `eth_getLogs` for ranges > 10000 blocks. Use chunked requests:
- Break `fromBlock..toBlock` into windows <= 8000–10000 blocks
- Merge results and process
- Or use a provider with indexer (Alchemy/QuickNode) or a subgraph (The Graph) for production

Example helper pattern (server-side):
- `chunkedGetLogs(rpcUrl, address, topics, fromBlock, toBlock, maxRange)`

Set `SERVER_RPC_URL` to `https://sepolia.base.org` or a provider endpoint.

---

## Troubleshooting (common issues & fixes)

- "Address ... invalid" — You used a placeholder or wallet address. Ensure `VITE_CONTRACT_ADDRESS` is the deployed contract address (20 bytes hex, 0x...).
- "NODE_ENV not recognized" on Windows — use `cross-env` in package.json scripts. Example: `"dev": "cross-env NODE_ENV=development tsx server/index.ts"`
- Faucet blocked/needs mainnet balance — many Base Sepolia faucets require a tiny Base mainnet balance or captcha. Use Sepolia faucet + Bridge (`https://bridge.base.org/`) to move funds to Base Sepolia.
- RPC error "ranges over 10000 blocks are not supported" — switch to chunked `getLogs` or use a paid provider.
- Missing global fetch on Node — running Node 18+ provides `fetch`. If not available, install `node-fetch` (but prefer upgrading Node).

---

## Testing

- Smart contract unit tests: Hardhat/Foundry test suites to validate mint behavior, one-per-address enforcement, non-transferability.
- Frontend: component tests (React Testing Library) for UI flows.
- Backend: integration tests for endpoints and mock RPC responses.

Suggested commands:
- `npm run check` — run TypeScript typecheck
- `npm test` — if test scripts added

---

## Security & best practices

- Never store private keys in `VITE_*` env variables — they get bundled to the client.
- Use server signing only if server is trusted and hosted securely; use KMS (AWS KMS / OpenZeppelin Defender) for production signing.
- Validate all user-supplied tokenURI values and sanitize inputs.
- Limit rate of server-side writes and protect owner-only endpoints with auth.

---

## Enhancements & roadmap
- Add a subgraph (The Graph) for fast indexed queries
- Add server-side rate-limiting and pagination endpoints
- Add user profiles and off-chain metadata editing with access controls
- Add better IPFS pinning (Pinata/Infura/Estuary) for guaranteed persistence
- Add unit tests & CI (GitHub Actions) to run build/test on PRs

---

## Contributing
1. Fork repo
2. Create feature branch
3. Open PR, describe changes and testing steps

---

## License
MIT

---

If you want, I can also add a shorter GitHub-ready README with badges and a separate `DEPLOYMENT.md` (Vercel + Render) — say the word and I'll add them next.
