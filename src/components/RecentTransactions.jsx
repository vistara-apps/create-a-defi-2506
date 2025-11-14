import { ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';

function RecentTransactions({ transactions }) {
  const getIcon = (type) => {
    switch (type) {
      case 'send':
        return <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'receive':
        return <ArrowDownLeft className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'swap':
        return <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'send':
        return 'var(--danger)';
      case 'receive':
        return 'var(--success)';
      case 'swap':
        return 'var(--accent-primary)';
      default:
        return 'var(--text-secondary)';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) {
      const minutes = Math.floor(diff / 60000);
      return `${minutes}m ago`;
    }
    return `${hours}h ago`;
  };

  return (
    <div 
      className="rounded-xl overflow-hidden opacity-0 animate-slide-in-right"
      style={{ 
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid',
        borderColor: 'var(--border-color)',
        animationDelay: '0.4s'
      }}
    >
      <div className="p-4 sm:p-6 border-b" style={{ borderColor: 'var(--border-color)' }}>
        <h3 className="text-lg sm:text-xl font-bold">Recent Activity</h3>
      </div>
      
      <div className="p-4 sm:p-6 space-y-4">
        {transactions.map((tx, index) => (
          <div 
            key={tx.id} 
            className="flex items-start gap-3 sm:gap-4 opacity-0 animate-fade-in"
            style={{ animationDelay: `${0.5 + index * 0.1}s` }}
          >
            <div 
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ 
                backgroundColor: `${getTypeColor(tx.type)}20`,
                color: getTypeColor(tx.type)
              }}
            >
              {getIcon(tx.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <p className="font-medium capitalize text-sm sm:text-base">{tx.type}</p>
                  <p className="text-xs sm:text-sm font-mono" style={{ color: 'var(--text-secondary)' }}>
                    {tx.asset}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-mono font-bold text-sm sm:text-base">
                    {tx.type === 'send' ? '-' : '+'}{tx.amount}
                  </p>
                  <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                    ${tx.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span className="truncate font-mono">{tx.hash}</span>
                <span className="flex-shrink-0">{formatTime(tx.timestamp)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 sm:p-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
        <button 
          className="w-full py-2.5 sm:py-3 rounded-lg font-medium transition-all text-sm sm:text-base"
          style={{ 
            backgroundColor: 'var(--bg-tertiary)',
            color: 'var(--accent-primary)',
            border: '1px solid',
            borderColor: 'var(--border-color)'
          }}
        >
          View All Transactions
        </button>
      </div>
    </div>
  );
}

export default RecentTransactions;