import { useReadContract } from 'wagmi'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, Shield, Lock, Database, ShieldQuestion } from 'lucide-react'
import { STUDY_BADGE_CONTRACT, CONTRACT_ADDRESS_VALID } from '@/lib/contracts'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { isAddress } from 'viem'
import { saveContractAddressToStorage, clearContractAddressFromStorage } from '@/lib/contracts'

export function ContractInfo() {
  const { data: totalSupply } = useReadContract({
    address: STUDY_BADGE_CONTRACT.address as `0x${string}`,
    abi: STUDY_BADGE_CONTRACT.abi,
    functionName: 'nextId',
  })

  const contractAddress = STUDY_BADGE_CONTRACT.address
  const displayAddress = CONTRACT_ADDRESS_VALID
    ? `${contractAddress.slice(0, 8)}...${contractAddress.slice(-4)}`
    : 'Not configured'
  const [tempAddress, setTempAddress] = useState<string>('')
  const [errorMsg, setErrorMsg] = useState<string>('')

  return (
    <Card className="bg-white dark:bg-card shadow-lg border border-gray-200 dark:border-gray-800 transition-colors" data-testid="card-contract-info">
      <CardHeader>
          <CardTitle className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
            <FileText className="text-white w-5 h-5" />
          </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-gray-100 transition-colors">Contract Details</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg transition-colors">
            <span className="text-sm font-medium text-gray-700">Contract Address</span>
            <Badge variant="secondary" className="font-mono text-xs" data-testid="text-contract-address">
              {displayAddress}
            </Badge>
          </div>

          {!CONTRACT_ADDRESS_VALID && (
            <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 text-xs transition-colors">
              Paste your deployed StudyBadge address (Sepolia):
              <div className="mt-2 flex gap-2">
                <Input
                  placeholder="0x..."
                  value={tempAddress}
                  onChange={(e) => setTempAddress(e.target.value)}
                  className="font-mono text-xs"
                />
                <Button
                  onClick={() => {
                    const v = tempAddress.trim()
                    if (!isAddress(v)) {
                      setErrorMsg('Invalid address')
                      return
                    }
                    saveContractAddressToStorage(v)
                    window.location.reload()
                  }}
                >Save</Button>
              </div>
              {errorMsg && <div className="mt-1 text-red-600">{errorMsg}</div>}
              <div className="mt-2 text-[11px] text-amber-700">You can also set <span className="font-mono">CONTRACT_ADDRESS_OVERRIDE</span> in <span className="font-mono">client/src/lib/local-config.ts</span> or <span className="font-mono">VITE_CONTRACT_ADDRESS</span> in <span className="font-mono">client/.env</span>.</div>
            </div>
          )}

          {CONTRACT_ADDRESS_VALID && (
            <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900 text-green-800 dark:text-green-200 text-xs flex items-center gap-2 transition-colors">
              <span>Configured</span>
              <Button variant="secondary" className="ml-auto" onClick={() => { clearContractAddressFromStorage(); window.location.reload(); }}>Clear</Button>
            </div>
          )}
          
          <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg transition-colors">
            <span className="text-sm font-medium text-gray-700">Network</span>
            <Badge className="bg-blue-100 text-blue-800">Sepolia</Badge>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg transition-colors">
            <span className="text-sm font-medium text-gray-700">Total Minted</span>
            <Badge className="bg-green-100 text-green-800" data-testid="text-total-supply">
              {totalSupply ? Number(totalSupply) : 0}
            </Badge>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-lg transition-colors">
            <span className="text-sm font-medium text-gray-700">Chain ID</span>
            <Badge className="bg-purple-100 text-purple-800">11155111</Badge>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 transition-colors">Contract Features</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center space-x-2">
              <Shield className="text-green-500 w-4 h-4" />
              <span>ERC-721 compliant with URI storage</span>
            </li>
            <li className="flex items-center space-x-2">
              <Lock className="text-red-500 w-4 h-4" />
              <span>Non-transferable (Soulbound)</span>
            </li>
            <li className="flex items-center space-x-2">
              <ShieldQuestion className="text-blue-500 w-4 h-4" />
              <span>One badge per address limit</span>
            </li>
            <li className="flex items-center space-x-2">
              <Database className="text-purple-500 w-4 h-4" />
              <span>IPFS metadata storage</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
