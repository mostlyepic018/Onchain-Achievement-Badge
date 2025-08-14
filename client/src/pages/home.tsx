import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from '@/lib/wagmi-config'
import { WalletConnect } from '@/components/wallet-connect'
import { ThemeToggle } from '@/components/theme-toggle'
import { HeroSection } from '@/components/hero-section'
import { MintingCard } from '@/components/minting-card'
import { ContractInfo } from '@/components/contract-info'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Medal, Terminal, Rocket, Globe, TriangleAlert, Copy, Check } from 'lucide-react'
import { useState } from 'react'

const queryClient = new QueryClient()

const linkedInPost = `🚀 Shipped my first onchain mini-project on Base!

Built a non-transferable Achievement Badge (soulbound NFT) + a clean Next.js app using OnchainKit.

▶️ One-click mint on Sepolia, one-per-address, IPFS metadata.

Tech stack: Solidity (OpenZeppelin), Foundry, Next.js, wagmi/viem, OnchainKit.

Next up: EAS attestations + gasless mint 🔥

#Base #Blockchain #Web3 #BuildOnchain`

function HomeContent() {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(linkedInPost)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-black/40 backdrop-blur shadow-sm border-b border-gray-200 dark:border-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <Medal className="text-white text-sm" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 transition-colors">Onchain Achievement Badges</h1>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
Sepolia
              </span>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors">
        <HeroSection />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <MintingCard />
          <ContractInfo />
        </div>

  {/* Recent Badges removed */}

        {/* Developer Setup Section */}
        <Card className="bg-white dark:bg-card shadow-lg border border-gray-200 dark:border-gray-800 mb-12 transition-colors" data-testid="card-developer-setup">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gray-800 dark:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                <Terminal className="text-white w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 transition-colors">Developer Setup</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Contract Deployment */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center space-x-2 transition-colors">
                  <Rocket className="text-blue-500 w-5 h-5" />
                  <span>Smart Contract Deployment</span>
                </h3>
                <div className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
                  <div className="text-green-400 mb-2"># Deploy StudyBadge contract</div>
                  <div className="text-gray-300">forge script script/Deploy.s.sol \</div>
                  <div className="text-gray-300 ml-4">--rpc-url $BASE_SEPOLIA_RPC_URL \</div>
                  <div className="text-gray-300 ml-4">--private-key $PRIVATE_KEY \</div>
                  <div className="text-gray-300 ml-4">--broadcast</div>
                  <div className="text-yellow-400 mt-2">✓ Contract deployed: 0x742d35dc...8a9c</div>
                </div>
              </div>

              {/* Frontend Setup */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center space-x-2 transition-colors">
                  <Globe className="text-green-500 w-5 h-5" />
                  <span>Frontend Development</span>
                </h3>
                <div className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm font-mono">
                  <div className="text-green-400 mb-2"># Setup Next.js + OnchainKit</div>
                  <div className="text-gray-300">npm create onchain@latest</div>
                  <div className="text-gray-300">cd frontend && npm install</div>
                  <div className="text-gray-300">npm run dev</div>
                  <div className="text-yellow-400 mt-2">✓ Server running on localhost:3000</div>
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg transition-colors">
              <h4 className="font-semibold text-amber-800 mb-2 flex items-center space-x-2">
                <TriangleAlert className="w-4 h-4" />
                <span className="dark:text-amber-200">Prerequisites</span>
              </h4>
              <ul className="text-sm text-amber-700 dark:text-amber-200 space-y-1 transition-colors">
                <li>• Node.js 18+ and Foundry installed</li>
<li>• Sepolia test ETH from faucet</li>
<li>• RPC URL for Sepolia network</li>
                <li>• Wallet connected (Coinbase Wallet or MetaMask)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* LinkedIn Post Section */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 shadow-lg border border-blue-200 dark:border-blue-900 transition-colors" data-testid="card-linkedin-post">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Medal className="text-white w-5 h-5" />
              </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 transition-colors">Ready to Share</h2>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                LinkedIn Post
              </span>
            </div>

              <div className="bg-white dark:bg-card rounded-lg p-4 border border-gray-200 dark:border-gray-800 mb-4 transition-colors">
                <pre className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-wrap font-sans transition-colors" data-testid="text-linkedin-post">
                {linkedInPost}
              </pre>
            </div>

            <Button
              onClick={copyToClipboard}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
              data-testid="button-copy-post"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy LinkedIn Post
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 gradient-bg rounded"></div>
                <span className="font-bold">Achievement Badges</span>
              </div>
              <p className="text-gray-400 text-sm">
Non-transferable NFT badges on Sepolia for showcasing onchain achievements.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Smart Contract</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub Repo</a></li>
<li><a href="#" className="hover:text-white transition-colors">Sepolia Faucet</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Network</h3>
              <ul className="space-y-2 text-sm text-gray-400">
<li>Sepolia Testnet</li>
                <li>Chain ID: 84532</li>
                <li>Block Explorer: BaseScan</li>
<li>RPC: Sepolia</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Built With</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Solidity & OpenZeppelin</li>
                <li>Foundry & Next.js</li>
                <li>OnchainKit by Coinbase</li>
                <li>Wagmi & Viem</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>Built for the Base ecosystem • MIT License • Showcase your onchain journey</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function Home() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <HomeContent />
      </QueryClientProvider>
    </WagmiProvider>
  )
}
