// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import Header from './components/Header';
import WalletConnect from './components/Walletconnect';
import TokenList from './components/Tokenlist';
import StatsGrid from './components/Statsgrid';
import Features from './components/Features';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [stats, setStats] = useState({
    totalBurns: 0,
    uniqueWallets: 0,
    uniqueTokens: 0
  });
  const [recentBurns, setRecentBurns] = useState([]);

  // Fetch stats on mount
  useEffect(() => {
    fetchStats();
    fetchRecentBurns();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchRecentBurns = async () => {
    try {
      const response = await fetch(`${API_URL}/recent-burns`);
      const data = await response.json();
      if (data.success) {
        setRecentBurns(data.data);
      }
    } catch (error) {
      console.error('Error fetching recent burns:', error);
    }
  };

  const handleBurnSuccess = async (burnData) => {
    try {
      const response = await fetch(`${API_URL}/burn`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          walletAddress,
          ...burnData
        }),
      });

      const data = await response.json();
      if (data.success) {
        // Refresh stats and recent burns
        fetchStats();
        fetchRecentBurns();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error recording burn:', error);
      return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-purple-950 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Header />
        
        <StatsGrid stats={stats} />

        <div className="max-w-4xl mx-auto">
          <WalletConnect
            isConnected={isConnected}
            setIsConnected={setIsConnected}
            walletAddress={walletAddress}
            setWalletAddress={setWalletAddress}
            setProvider={setProvider}
            setSigner={setSigner}
          />

          {isConnected && (
            <TokenList
              walletAddress={walletAddress}
              signer={signer}
              onBurnSuccess={handleBurnSuccess}
            />
          )}
        </div>

        <Features />

        {/* Recent Burns Section */}
        {recentBurns.length > 0 && (
          <div className="max-w-4xl mx-auto mt-12">
            <h2 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Recent Burns 🔥
            </h2>
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <div className="space-y-3">
                {recentBurns.slice(0, 5).map((burn) => (
                  <div
                    key={burn.id}
                    className="flex justify-between items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all"
                  >
                    <div>
                      <p className="font-mono text-sm text-cyan-400">
                        {burn.wallet_address.slice(0, 6)}...{burn.wallet_address.slice(-4)}
                      </p>
                      <p className="text-gray-400 text-xs mt-1">
                        {new Date(burn.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{burn.token_name}</p>
                      <p className="text-sm text-gray-400">{burn.amount} {burn.token_symbol}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 text-gray-400">
          <p>Built for the Monad Ecosystem</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="https://monad.xyz" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              Monad.xyz
            </a>
            <a href="#" className="hover:text-purple-400 transition-colors">Docs</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Discord</a>
          </div>
          <p className="mt-4 text-sm opacity-60">⚠️ Demo Interface - Testnet</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
