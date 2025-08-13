import { useReadContract } from 'wagmi'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, Shield, Lock, Database, ShieldQuestion } from 'lucide-react'
import { STUDY_BADGE_CONTRACT } from '@/lib/contracts'

export function ContractInfo() {
  const { data: totalSupply } = useReadContract({
    address: STUDY_BADGE_CONTRACT.address as `0x${string}`,
    abi: STUDY_BADGE_CONTRACT.abi,
    functionName: 'nextId',
  })

  const contractAddress = STUDY_BADGE_CONTRACT.address
  const displayAddress = `${contractAddress.slice(0, 8)}...${contractAddress.slice(-4)}`

  return (
    <Card className="bg-white shadow-lg border border-gray-200" data-testid="card-contract-info">
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
            <FileText className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-bold text-gray-900">Contract Details</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Contract Address</span>
            <Badge variant="secondary" className="font-mono text-xs" data-testid="text-contract-address">
              {displayAddress}
            </Badge>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Network</span>
            <Badge className="bg-blue-100 text-blue-800">Base Sepolia</Badge>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Total Minted</span>
            <Badge className="bg-green-100 text-green-800" data-testid="text-total-supply">
              {totalSupply ? Number(totalSupply) : 0}
            </Badge>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Chain ID</span>
            <Badge className="bg-purple-100 text-purple-800">84532</Badge>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Contract Features</h3>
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
