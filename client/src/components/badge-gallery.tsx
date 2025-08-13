import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Code, Rocket, Star } from 'lucide-react'

interface BadgeItem {
  id: number
  name: string
  description: string
  icon: typeof Code
  address: string
  timeAgo: string
  gradient: string
}

const recentBadges: BadgeItem[] = [
  {
    id: 43,
    name: 'Dev Builder',
    description: 'First smart contract deployment on Base Sepolia',
    icon: Code,
    address: '0x742d...8a9c',
    timeAgo: '2 mins ago',
    gradient: 'from-blue-500 to-purple-600',
  },
  {
    id: 42,
    name: 'Early Adopter',
    description: 'Among the first 50 badge holders',
    icon: Rocket,
    address: '0x893f...2bc1',
    timeAgo: '5 mins ago',
    gradient: 'from-green-500 to-blue-500',
  },
  {
    id: 41,
    name: 'Base Pioneer',
    description: 'Exploring the Base ecosystem',
    icon: Star,
    address: '0x1a2b...9ef3',
    timeAgo: '8 mins ago',
    gradient: 'from-purple-500 to-pink-500',
  },
]

export function BadgeGallery() {
  return (
    <Card className="bg-white shadow-lg border border-gray-200" data-testid="card-badge-gallery">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Trophy className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Recent Badges</span>
          </CardTitle>
          <span className="text-sm text-gray-500">Live from Base Sepolia</span>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentBadges.map((badge) => {
            const IconComponent = badge.icon
            return (
              <div
                key={badge.id}
                className={`group bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200 hover:shadow-lg transition-all hover:scale-105`}
                data-testid={`card-badge-${badge.id}`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${badge.gradient} rounded-full flex items-center justify-center badge-glow`}>
                    <IconComponent className="text-white w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900" data-testid={`text-badge-name-${badge.id}`}>
                      {badge.name}
                    </h3>
                    <p className="text-xs text-gray-600" data-testid={`text-badge-id-${badge.id}`}>
                      Badge #{badge.id}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-3" data-testid={`text-badge-description-${badge.id}`}>
                  {badge.description}
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="font-mono text-xs" data-testid={`text-badge-address-${badge.id}`}>
                    {badge.address}
                  </Badge>
                  <span className="text-xs text-gray-500" data-testid={`text-badge-time-${badge.id}`}>
                    {badge.timeAgo}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
