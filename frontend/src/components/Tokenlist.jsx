// frontend/src/components/TokenList.jsx
import { useState } from 'react';
import { Flame, Trash2 } from 'lucide-react';

const mockTokens = [
  { id: 1, name: 'ScamCoin', symbol: 'SCAM', balance: '1,000,000', icon: '💩' },
  { id: 2, name: 'DustToken', symbol: 'DUST', balance: '0.0001', icon: '✨' },
  { id: 3, name: 'RuggedNFT', symbol: 'RUG', balance: '5', icon: '🎭' },
  { id: 4, name: 'SpamToken', symbol: 'SPAM', balance: '999,999', icon: '📧' },
  { id: 5, name: 'AirdropTrash', symbol: 'AIRDP', balance: '50,000', icon: '🗑️' },
  { id: 6, name: 'DeadProject', symbol: 'DEAD', balance: '100', icon: '☠️' }
];

export default function TokenList({ walletAddress, signer, onBurnSuccess }) {
  const [selectedTokens, setSelectedTokens] = useState(new Set());
  const [isBurning, setIsBurning] = useState(false);

  const toggleToken = (tokenId) => {
    setSelectedTokens(prev => {
      const newSet = new Set(prev);
      if (newSet.has(tokenId)) {
        newSet.delete(tokenId);
      } else {
        newSet.add(tokenId);
      }
      return newSet;
    });
  };

  const handleBurn = async () => {
    if (selectedTokens.size === 0) {
      alert('Please select at least one token to burn');
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to burn ${selectedTokens.size} token(s)?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    setIsBurning(true);

    try {
      // In production, you would actually burn tokens here
      // For demo, we'll simulate and record in database
      
      for (const tokenId of selectedTokens) {
        const token = mockTokens.find(t => t.id === tokenId);
        
        const success = await onBurnSuccess({
          tokenName: token.name,
          tokenSymbol: token.symbol,
          amount: token.balance,
          txHash: '0x' + Math.random().toString(16).slice(2, 66) // Mock tx hash
        });

        if (!success) {
          throw new Error('Failed to record burn');
        }
      }

      alert(`✅ Successfully burned ${selectedTokens.size} token(s)!\n\nYour wallet is now cleaner.`);
      setSelectedTokens(new Set());
    } catch (error) {
      console.error('Burn error:', error);
      alert('Failed to burn tokens: ' + error.message);
    } finally {
      setIsBurning(false);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Trash2 className="w-6 h-6 text-red-400" />
          Select Tokens to Burn
        </h2>
        <span className="text-sm text-gray-400">
          {selectedTokens.size} selected
        </span>
      </div>

      <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
        {mockTokens.map(token => (
          <div
            key={token.id}
            onClick={() => toggleToken(token.id)}
            className={`
              flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all
              ${selectedTokens.has(token.id) 
                ? 'bg-red-500/20 border-2 border-red-500' 
                : 'bg-white/5 border-2 border-white/10 hover:bg-white/10'
              }
            `}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-2xl">
                {token.icon}
              </div>
              <div>
                <h3 className="font-semibold text-lg">{token.name}</h3>
                <p className="text-sm text-gray-400">
                  {token.balance} {token.symbol}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {selectedTokens.has(token.id) ? (
                <span className="px-4 py-2 bg-red-500 rounded-lg font-semibold">
                  ✓ Selected
                </span>
              ) : (
                <span className="px-4 py-2 bg-white/10 rounded-lg font-semibold">
                  Select
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleBurn}
        disabled={isBurning || selectedTokens.size === 0}
        className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 rounded-xl font-bold text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-3"
      >
        <Flame className="w-6 h-6" />
        {isBurning ? 'Burning...' : `Burn ${selectedTokens.size > 0 ? selectedTokens.size : ''} Token${selectedTokens.size !== 1 ? 's' : ''}`}
      </button>
    </div>
  );
}