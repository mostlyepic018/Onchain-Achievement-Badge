import { createConfig, http } from 'wagmi'
import { sepolia } from 'wagmi/chains'
import { coinbaseWallet, metaMask, walletConnect } from 'wagmi/connectors'

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'default-project-id'

export const config = createConfig({
  chains: [sepolia],
  connectors: [
    coinbaseWallet({
      appName: 'Onchain Achievement Badges',
      appLogoUrl: 'https://example.com/logo.png',
    }),
    metaMask(),
    walletConnect({
      projectId,
    }),
  ],
  transports: {
    [sepolia.id]: http(import.meta.env.VITE_SEPOLIA_RPC_URL),
  },
})
