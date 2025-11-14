import { TrendingUp, TrendingDown } from 'lucide-react';

function PortfolioOverview({ totalBalance, change24h, changePercent }) {
  const isPositive = change24h >= 0;

  return (
    <div 
      className="rounded-xl p-6 sm:p-8 opacity-0 animate-fade-in-up"
      style={{ 
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid',
        borderColor: 'var(--border-color)',
        animationDelay: '0.2s'
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-sm sm:text-base mb-2" style={{ color: 'var(--text-secondary)' }}>
            Total Portfolio Value
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-mono mb-3 sm:mb-4">
            ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
          <div className="flex items-center gap-2 flex-wrap">
            <div 
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm sm:text-base font-medium"
              style={{ 
                backgroundColor: isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: isPositive ? 'var(--success)' : 'var(--danger)'
              }}
            >
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span className="font-mono">
                {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
              </span>
            </div>
            <span className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              {isPositive ? '+' : ''}${Math.abs(change24h).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (24h)
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          <div className="text-center sm:text-right">
            <p className="text-xs sm:text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>Assets</p>
            <p className="text-lg sm:text-xl font-bold font-mono">4</p>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-xs sm:text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>Networks</p>
            <p className="text-lg sm:text-xl font-bold font-mono">3</p>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-xs sm:text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>APY</p>
            <p className="text-lg sm:text-xl font-bold font-mono" style={{ color: 'var(--success)' }}>4.2%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PortfolioOverview;