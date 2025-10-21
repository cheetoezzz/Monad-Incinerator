// frontend/src/components/Features.jsx
import { Zap, Gem, Shield, Trash2, Lock, Settings } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'Lightning Fast',
      description: "Powered by Monad's 10,000 TPS throughput with 1-second block times and instant finality",
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: <Gem className="w-10 h-10" />,
      title: 'Near-Zero Fees',
      description: "Benefit from Monad's ultra-low gas fees, keeping more value in your pocket",
      gradient: 'from-purple-400 to-pink-500'
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'EVM Compatible',
      description: 'Full bytecode compatibility with Ethereum - your familiar tools work seamlessly',
      gradient: 'from-blue-400 to-cyan-500'
    },
    {
      icon: <Trash2 className="w-10 h-10" />,
      title: 'Clean Wallet',
      description: 'Remove spam tokens, scam NFTs, and unused assets to optimize your wallet',
      gradient: 'from-red-400 to-orange-500'
    },
    {
      icon: <Lock className="w-10 h-10" />,
      title: 'Secure & Safe',
      description: 'All burns are executed on-chain with full transparency and immutability',
      gradient: 'from-green-400 to-emerald-500'
    },
    {
      icon: <Settings className="w-10 h-10" />,
      title: 'Parallel Execution',
      description: "Leveraging Monad's optimistic parallel execution for maximum efficiency",
      gradient: 'from-indigo-400 to-purple-500'
    }
  ];

  return (
    <div className="mt-16 mb-12">
      <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
        Why Choose Monad Incinerator?
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all transform hover:scale-105 hover:shadow-2xl"
          >
            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4`}>
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-gray-400 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}