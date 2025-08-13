import { Award, Lock, UserCheck, Box } from 'lucide-react'

export function HeroSection() {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center justify-center w-16 h-16 gradient-bg rounded-full mb-6 badge-glow animate-pulse-slow">
        <Award className="text-white text-2xl" />
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Mint Your <span className="gradient-text">Achievement Badge</span>
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
        Non-transferable NFT badges on Base Sepolia. Prove your onchain journey with soulbound tokens that showcase your achievements.
      </p>
      <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <Lock className="w-4 h-4 text-green-500" />
          <span>Non-transferable</span>
        </div>
        <div className="flex items-center space-x-2">
          <UserCheck className="w-4 h-4 text-blue-500" />
          <span>One per address</span>
        </div>
        <div className="flex items-center space-x-2">
          <Box className="w-4 h-4 text-purple-500" />
          <span>Built on Base</span>
        </div>
      </div>
    </div>
  )
}
