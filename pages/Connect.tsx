
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface WalletOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

const Connect: React.FC = () => {
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'success' | 'failed'>('idle');

  const wallets: WalletOption[] = [
    {
      id: 'metamask',
      name: 'MetaMask',
      color: 'hover:border-orange-500/50',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path d="M22 12l-1.5 5.5-3.5-2.5-1 4.5-4-5-4 5-1-4.5-3.5 2.5L2 12l4-7 4.5 1 1.5-3.5 1.5 3.5 4.5-1z" fill="#E2761B" />
        </svg>
      )
    },
    {
      id: 'coinbase',
      name: 'Coinbase Wallet',
      color: 'hover:border-blue-500/50',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <circle cx="12" cy="12" r="10" fill="#0052FF" />
          <rect x="7" y="7" width="10" height="10" rx="1" fill="white" />
        </svg>
      )
    },
    {
      id: 'phantom',
      name: 'Phantom',
      color: 'hover:border-purple-500/50',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 11c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-7 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" fill="#AB9FF2" />
        </svg>
      )
    },
    {
      id: 'walletconnect',
      name: 'WalletConnect',
      color: 'hover:border-sky-400/50',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path d="M12 5l-8 6h16l-8-6zm0 14l-8-6h16l-8 6z" fill="#3B99FC" />
        </svg>
      )
    },
    {
      id: 'trust',
      name: 'Trust Wallet',
      color: 'hover:border-blue-600/50',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path d="M12 2L4 5v6c0 5.5 3.5 10.5 8 12 4.5-1.5 8-6.5 8-12V5l-8-3z" fill="#3375BB" />
        </svg>
      )
    }
  ];

  const handleConnect = (walletId: string) => {
    if (status !== 'idle') return;
    setConnectingId(walletId);
    setStatus('connecting');

    // Mock connection logic
    setTimeout(() => {
      const isSuccess = Math.random() > 0.3; // 70% success rate
      setStatus(isSuccess ? 'success' : 'failed');
      
      if (isSuccess) {
        // Reset after 3 seconds on success
        setTimeout(() => {
          setStatus('idle');
          setConnectingId(null);
        }, 3000);
      } else {
        // Allow retry after 2 seconds
        setTimeout(() => {
          setStatus('idle');
          setConnectingId(null);
        }, 2000);
      }
    }, 2000);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] -z-10 rounded-full animate-pulse"></div>
      
      <div className="w-full max-w-md">
        <div className="glass rounded-[40px] p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Status Notifications */}
          {status === 'success' && (
            <div className="absolute top-0 left-0 w-full p-4 bg-emerald-500/20 text-emerald-400 text-sm font-bold text-center border-b border-emerald-500/20 animate-slide-down">
              Successfully connected! Redirecting...
            </div>
          )}
          {status === 'failed' && (
            <div className="absolute top-0 left-0 w-full p-4 bg-rose-500/20 text-rose-400 text-sm font-bold text-center border-b border-rose-500/20 animate-slide-down">
              Connection failed. Please try again.
            </div>
          )}

          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-white mb-3">Connect your Wallet</h1>
            <p className="text-slate-400 font-medium">Select your preferred wallet to sign in.</p>
          </div>

          <div className="space-y-4">
            {status === 'connecting' ? (
              <div className="py-20 flex flex-col items-center justify-center space-y-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-slate-800 border-t-blue-500 animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center">
                      {wallets.find(w => w.id === connectingId)?.icon}
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-xl">Connecting to {wallets.find(w => w.id === connectingId)?.name}...</p>
                  <p className="text-slate-500 text-sm mt-2">Check your wallet extension for any pending requests.</p>
                </div>
              </div>
            ) : (
              wallets.map((wallet) => (
                <button
                  key={wallet.id}
                  onClick={() => handleConnect(wallet.id)}
                  disabled={status !== 'idle'}
                  className={`w-full group flex items-center gap-4 p-5 bg-slate-800/40 hover:bg-slate-700/50 rounded-2xl border border-white/5 transition-all duration-300 transform hover:-translate-y-1 ${wallet.color} hover:shadow-lg hover:shadow-current/5`}
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {wallet.icon}
                  </div>
                  <span className="text-lg font-bold text-slate-100 group-hover:text-white">{wallet.name}</span>
                  <span className="ml-auto text-slate-600 group-hover:text-blue-400 transition-colors">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
              ))
            )}
          </div>

          <div className="mt-10 pt-8 border-t border-slate-800/50 text-center">
            <p className="text-slate-500 text-sm mb-4">
              New to crypto? <button className="text-blue-400 font-bold hover:underline">Learn about wallets</button>
            </p>
            <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold px-4 leading-relaxed">
              By connecting your wallet, you agree to our <br />
              <button className="text-slate-500 hover:text-white">Terms of Service</button> and <button className="text-slate-500 hover:text-white">Privacy Policy</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Connect;
