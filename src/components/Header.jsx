import { Wallet, TrendingUp, RefreshCw } from 'lucide-react';

function Header({ onRefresh }) {
  return (
    <header 
      className="border-b opacity-0 animate-fade-in"
      style={{ 
        borderColor: 'var(--border-color)',
        backgroundColor: 'rgba(17, 24, 39, 0.8)',
        backdropFilter: 'blur(10px)',
        animationDelay: '0.1s'
      }}
    >
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center"
              style={{ 
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)'
              }}
            >
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold font-mono">DeFi Portfolio</h1>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Real-time asset tracking
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.location.reload()}
              className="p-2 rounded-lg transition-all flex items-center justify-center"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)'
              }}
            >
              <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button 
              className="w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              style={{ 
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                color: 'white'
              }}
            >
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-mono">0x742d...3a9f</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;