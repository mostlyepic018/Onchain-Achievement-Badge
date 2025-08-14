import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Wallet, WifiOff } from 'lucide-react'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    return (
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 transition-colors">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>Connected to Sepolia</span>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="font-mono text-xs">
            {`${address.slice(0, 6)}...${address.slice(-4)}`}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => disconnect()}
            data-testid="button-disconnect"
          >
            <WifiOff className="w-4 h-4 mr-2" />
            Disconnect
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-2">
      {connectors.map((connector) => (
        <Button
          key={connector.id}
          onClick={() => connect({ connector })}
          disabled={isPending}
          className="gradient-bg hover:opacity-90 text-white font-medium transition-all transform hover:scale-105"
          data-testid={`button-connect-${connector.id}`}
        >
          <Wallet className="w-4 h-4 mr-2" />
          {isPending ? 'Connecting...' : `Connect ${connector.name}`}
        </Button>
      ))}
    </div>
  )
}
