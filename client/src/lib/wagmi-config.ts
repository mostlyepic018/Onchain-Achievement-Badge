import { createConfig, http } from 'wagmi'
import { baseSepolia } from 'wagmi/chains'
import { coinbaseWallet, metaMask, walletConnect } from 'wagmi/connectors'

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'default-project-id'

export const config = createConfig({
  chains: [baseSepolia],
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
    [baseSepolia.id]: http(),
  },
})
