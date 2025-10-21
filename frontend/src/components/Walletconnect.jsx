// frontend/src/components/WalletConnect.jsx
import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { Wallet } from 'lucide-react';

const MONAD_NETWORK = {
  chainId: '0x29A',
  chainName: 'Monad Testnet',
  nativeCurrency: {
    name: 'Monad',
    symbol: 'MONAD',
    decimals: 18
  },
  rpcUrls: ['https://testnet-rpc.monad.xyz'],
  blockExplorerUrls: ['https://explorer.monad.xyz']
};

export default function WalletConnect({ 
  isConnected, 
  setIsConnected, 
  walletAddress, 
  setWalletAddress,
  setProvider,
  setSigner 
}) {
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    // Listen for account changes
    if (window.phantom?.ethereum) {
      window.phantom.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
          handleDisconnect();
        } else if (accounts[0] !== walletAddress) {
          setWalletAddress(accounts[0]);
        }
      });

      window.phantom.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, [walletAddress]);

  const handleConnect = async () => {
    setIsConnecting(true);

    try {
      if (!window.phantom?.ethereum?.isPhantom) {
        alert('Phantom wallet not detected!\n\nPlease install Phantom browser extension.\n\nVisit: https://phantom.app');
        setIsConnecting(false);
        return;
      }

      const provider = new ethers.BrowserProvider(window.phantom.ethereum);
      const accounts = await window.phantom.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });

      if (accounts.length > 0) {
        const signer = await provider.getSigner();
        
        // Try to switch to Monad network
        try {
          await window.phantom.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: MONAD_NETWORK.chainId }],
          });
        } catch (switchError) {
          if (switchError.code === 4902) {
            try {
              await window.phantom.ethereum.request({
                method: 'wallet_addEthereumChain',
                params: [MONAD_NETWORK],
              });
            } catch (addError) {
              console.error('Failed to add Monad network:', addError);
            }
          }
        }

        setProvider(provider);
        setSigner(signer);
        setWalletAddress(accounts[0]);
        setIsConnected(true);
      }
    } catch (error) {
      console.error('Connection error:', error);
      alert('Failed to connect: ' + error.message);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress('');
    setProvider(null);
    setSigner(null);
  };

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl mb-8">
      {isConnected ? (
        <div className="space-y-4">
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4 text-center">
            <p className="text-sm text-gray-400 mb-2">Connected Wallet</p>
            <p className="font-mono text-cyan-400 text-lg">
              {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
            </p>
          </div>
          <button
            onClick={handleDisconnect}
            className="w-full py-4 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-all transform hover:scale-105"
          >
            Disconnect Wallet
          </button>
        </div>
      ) : (
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="w-full py-6 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 rounded-xl font-bold text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-3"
        >
          <Wallet className="w-6 h-6" />
          {isConnecting ? 'Connecting...' : 'Connect Phantom Wallet'}
        </button>
      )}
    </div>
  );
}