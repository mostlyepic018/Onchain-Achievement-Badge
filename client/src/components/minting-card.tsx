import { useEffect, useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract, useChainId, useSwitchChain } from 'wagmi'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Hammer, Star, Plus, CheckCircle, ExternalLink } from 'lucide-react'
import { STUDY_BADGE_CONTRACT, CONTRACT_ADDRESS_VALID } from '@/lib/contracts'
import { sepolia } from 'wagmi/chains'
import { useToast } from '@/hooks/use-toast'

export function MintingCard() {
  const [tokenURI, setTokenURI] = useState('ipfs://QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG/metadata.json')
  const { address, isConnected } = useAccount()
  const { toast } = useToast()
  const currentChainId = useChainId()
  const { switchChainAsync } = useSwitchChain()
  const [isStuck, setIsStuck] = useState(false)
  
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  
  const { isLoading: isConfirming, isSuccess, isError: isTxError, failureReason } = useWaitForTransactionReceipt({
    hash,
  })

  useEffect(() => {
    if (!hash) return
    setIsStuck(false)
    const timer = setTimeout(() => setIsStuck(true), 120_000)
    return () => clearTimeout(timer)
  }, [hash])

  const { data: alreadyMinted } = useReadContract({
    address: STUDY_BADGE_CONTRACT.address as `0x${string}`,
    abi: STUDY_BADGE_CONTRACT.abi,
    functionName: 'minted',
    args: address ? [address] : undefined,
    query: {
      enabled: Boolean(address && CONTRACT_ADDRESS_VALID),
    },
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

    if (!CONTRACT_ADDRESS_VALID) {
      toast({
        title: 'Contract address not configured',
        description: 'Set CONTRACT_ADDRESS_OVERRIDE in client/src/lib/local-config.ts or VITE_CONTRACT_ADDRESS in client/.env to a valid Sepolia address (0x...).',
        variant: 'destructive',
      })
      return
    }

    if (alreadyMinted) {
      toast({
        title: 'Already minted',
        description: 'Each address can mint only once.',
      })
      return
    }

    try {
      if (currentChainId !== sepolia.id) {
        try {
          await switchChainAsync({ chainId: sepolia.id })
        } catch (e) {
          toast({
            title: 'Wrong network',
            description: 'Please switch to Sepolia to mint.',
            variant: 'destructive',
          })
          return
        }
      }
      writeContract({
        address: STUDY_BADGE_CONTRACT.address as `0x${string}`,
        abi: STUDY_BADGE_CONTRACT.abi,
        functionName: 'mint',
        args: [tokenURI],
        chainId: sepolia.id,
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
    ? `https://sepolia.etherscan.io/tx/${hash}`
    : null

  return (
    <Card className="bg-white dark:bg-card shadow-lg border border-gray-200 dark:border-gray-800 transition-colors" data-testid="card-minting">
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
            <Hammer className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-bold text-gray-900 dark:text-gray-100 transition-colors">Mint Your Badge</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Wallet Connection Status */}
        {isConnected && address ? (
          <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-900 transition-colors">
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
            <Label htmlFor="tokenURI" className="text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors">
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
            <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block transition-colors">
              Badge Preview
            </Label>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4 text-center bg-gray-50 dark:bg-gray-900 transition-colors">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-3 badge-glow">
                <Star className="text-white text-xl" />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 transition-colors" data-testid="text-badge-name">
                Onchain Builder Badge
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors" data-testid="text-badge-description">
                Achievement for building on Sepolia
              </p>
            </div>
          </div>

          <Button
            onClick={handleMint}
            disabled={!isConnected || isPending || (isConfirming && !isStuck) || Boolean(alreadyMinted)}
            className="w-full gradient-bg hover:opacity-90 text-white font-semibold transition-all transform hover:scale-105"
            data-testid="button-mint"
          >
            <Plus className="w-4 h-4 mr-2" />
            {alreadyMinted
              ? 'Already Minted'
              : (isPending || isConfirming)
                ? 'Minting...'
                : isTxError
                  ? 'Retry Mint'
                  : 'Mint Badge'}
          </Button>
        </div>

        {/* Transaction Status */}
        {isConfirming && isStuck && (
          <Alert data-testid="alert-stuck">
            <AlertDescription>
              Pending for a while. The transaction might be underpriced or dropped. You can try again or wait longer.
            </AlertDescription>
          </Alert>
        )}
        {(error || isTxError) && (
          <Alert variant="destructive" data-testid="alert-error">
            <AlertDescription>
              {error?.message
                ? error.message
                : failureReason?.message
                  ? failureReason.message
                  : 'Transaction failed. Please try again.'}
            </AlertDescription>
          </Alert>
        )}

        {alreadyMinted && (
          <Alert className="bg-blue-50 border-blue-200">
            <AlertDescription className="text-blue-800">
              You have already minted this badge. Use another address to mint again.
            </AlertDescription>
          </Alert>
        )}

        {hash && !isTxError && (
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
