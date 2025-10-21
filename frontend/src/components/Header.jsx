// frontend/src/components/Header.jsx
import { Flame } from 'lucide-react';

export default function Header() {
  return (
    <header className="text-center py-12 mb-8">
      <div className="flex items-center justify-center gap-4 mb-6">
        <Flame className="w-12 h-12 text-orange-500 animate-pulse" />
      </div>
      
      <h1 className="text-6xl font-extrabold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent animate-gradient">
        MONAD INCINERATOR
      </h1>
      
      <p className="text-xl text-gray-300 mb-4">
        Clean up your wallet by burning unwanted tokens & NFTs
      </p>
      
      <div className="inline-block px-6 py-2 bg-purple-500/20  border-purple-500 rounded-full text-purple-400 font-semibold">
         MONAD NETWORK
      </div>
    </header>
  );
}