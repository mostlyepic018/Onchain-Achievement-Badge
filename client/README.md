# Client setup

1. Put your contract address in one of these places:
   - Preferred: edit `client/src/lib/local-config.ts` and set `CONTRACT_ADDRESS_OVERRIDE` to your `0x...` address, or
   - Env: create `client/.env` with `VITE_CONTRACT_ADDRESS=0x...`

2. Start the app:

```
npm run dev
```

Network: Base Sepolia (chain id 84532).

