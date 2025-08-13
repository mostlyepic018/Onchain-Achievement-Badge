import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Hammer, Star, Plus, CheckCircle, ExternalLink } from 'lucide-react'
import { STUDY_BADGE_CONTRACT } from '@/lib/contracts'
import { baseSepolia } from 'wagmi/chains'
import { useToast } from '@/hooks/use-toast'

export function MintingCard() {
  const [tokenURI, setTokenURI] = useState('ipfs://QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG/metadata.json')
  const { address, isConnected } = useAccount()
  const { toast } = useToast()
  
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const handleMint = async () => {
    if (!isConnected || !address) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet to mint a badge.",
        variant: "destructive",
      })
      return
    }

    if (!tokenURI.trim()) {
      toast({
        title: "Invalid token URI",
        description: "Please provide a valid IPFS metadata URI.",
        variant: "destructive",
      })
      return
    }

    try {
      writeContract({
        address: STUDY_BADGE_CONTRACT.address as `0x${string}`,
        abi: STUDY_BADGE_CONTRACT.abi,
        functionName: 'mint',
        args: [tokenURI],
      })
    } catch (err) {
      console.error('Minting error:', err)
      toast({
        title: "Minting failed",
        description: "Failed to submit transaction. Please try again.",
        variant: "destructive",
      })
    }
  }

  const explorerUrl = hash 
    ? `https://sepolia.basescan.org/tx/${hash}`
    : null

  return (
    <Card className="bg-white shadow-lg border border-gray-200" data-testid="card-minting">
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
            <Hammer className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-bold text-gray-900">Mint Your Badge</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Wallet Connection Status */}
        {isConnected && address ? (
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <Badge variant="outline" className="font-mono text-xs" data-testid="text-wallet-address">
                {`${address.slice(0, 6)}...${address.slice(-4)}`}
              </Badge>
              <span className="text-xs text-blue-600">Connected</span>
            </div>
          </div>
        ) : (
          <Alert>
            <AlertDescription>
              Please connect your wallet to mint a badge.
            </AlertDescription>
          </Alert>
        )}

        {/* Mint Form */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="tokenURI" className="text-sm font-medium text-gray-700">
              Token URI (IPFS Metadata)
            </Label>
            <Input
              id="tokenURI"
              type="text"
              value={tokenURI}
              onChange={(e) => setTokenURI(e.target.value)}
              placeholder="ipfs://QmXxx.../metadata.json"
              className="font-mono text-sm"
              data-testid="input-token-uri"
            />
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2 block">
              Badge Preview
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center bg-gray-50">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-3 badge-glow">
                <Star className="text-white text-xl" />
              </div>
              <h4 className="font-semibold text-gray-900" data-testid="text-badge-name">
                Onchain Builder Badge
              </h4>
              <p className="text-sm text-gray-600" data-testid="text-badge-description">
                Achievement for building on Base Sepolia
              </p>
            </div>
          </div>

          <Button
            onClick={handleMint}
            disabled={!isConnected || isPending || isConfirming}
            className="w-full gradient-bg hover:opacity-90 text-white font-semibold transition-all transform hover:scale-105"
            data-testid="button-mint"
          >
            <Plus className="w-4 h-4 mr-2" />
            {isPending || isConfirming ? 'Minting...' : 'Mint Badge'}
          </Button>
        </div>

        {/* Transaction Status */}
        {error && (
          <Alert variant="destructive" data-testid="alert-error">
            <AlertDescription>
              {error.message || 'Transaction failed. Please try again.'}
            </AlertDescription>
          </Alert>
        )}

        {hash && (
          <Alert className="bg-green-50 border-green-200" data-testid="alert-success">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <AlertDescription className="text-green-800">
              <div className="font-medium mb-1">
                {isConfirming ? 'Transaction Pending...' : 'Transaction Confirmed!'}
              </div>
              {explorerUrl && (
                <a
                  href={explorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-green-600 hover:text-green-800 underline font-mono flex items-center"
                  data-testid="link-explorer"
                >
                  {`${hash.slice(0, 10)}...${hash.slice(-8)}`}
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              )}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
