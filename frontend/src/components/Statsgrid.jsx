// frontend/src/components/StatsGrid.jsx
import { Zap, Flame, Users, Coins } from 'lucide-react';

export default function StatsGrid({ stats }) {
  const statCards = [
    {
      icon: <Zap className="w-8 h-8" />,
      number: '10,000',
      label: 'TPS Speed',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: <Flame className="w-8 h-8" />,
      number: stats.totalBurns.toLocaleString(),
      label: 'Total Burns',
      color: 'from-red-400 to-pink-500'
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: stats.uniqueWallets.toLocaleString(),
      label: 'Unique Wallets',
      color: 'from-purple-400 to-indigo-500'
    },
    {
      icon: <Coins className="w-8 h-8" />,
      number: '<$0.01',
      label: 'Gas Fees',
      color: 'from-cyan-400 to-blue-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {statCards.map((stat, index) => (
        <div
          key={index}
          className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all transform hover:scale-105 hover:shadow-2xl"
        >
          <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-4`}>
            {stat.icon}
          </div>
          <div className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
            {stat.number}
          </div>
          <div className="text-sm text-gray-400 uppercase tracking-wide">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}