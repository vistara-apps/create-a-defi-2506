import { TrendingUp, TrendingDown } from 'lucide-react';

function AssetList({ assets }) {
  return (
    <div 
      className="rounded-xl overflow-hidden opacity-0 animate-fade-in-up"
      style={{ 
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid',
        borderColor: 'var(--border-color)',
        animationDelay: '0.3s'
      }}
    >
      <div className="p-4 sm:p-6 border-b" style={{ borderColor: 'var(--border-color)' }}>
        <h3 className="text-lg sm:text-xl font-bold">Your Assets</h3>
      </div>
      
      <div className="overflow-x-auto">
        <div className="min-w-full inline-block align-middle">
          <table className="min-w-full">
            <thead style={{ backgroundColor: 'var(--bg-tertiary)' }}>
              <tr>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Asset
                </th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Balance
                </th>
                <th className="hidden sm:table-cell px-4 sm:px-6 py-3 sm:py-4 text-right text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Price
                </th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Value
                </th>
                <th className="hidden md:table-cell px-4 sm:px-6 py-3 sm:py-4 text-right text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  24h Change
                </th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
              {assets.map((asset, index) => (
                <tr 
                  key={asset.id} 
                  className="hover:bg-opacity-50 transition-colors opacity-0 animate-fade-in-up"
                  style={{ 
                    backgroundColor: 'transparent',
                    animationDelay: `${0.4 + index * 0.1}s`
                  }}
                >
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-sm sm:text-base"
                        style={{ 
                          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))'
                        }}
                      >
                        {asset.symbol.substring(0, 1)}
                      </div>
                      <div>
                        <div className="font-bold text-sm sm:text-base">{asset.symbol}</div>
                        <div className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {asset.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-right">
                    <div className="font-mono font-medium text-sm sm:text-base">{asset.balance}</div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {asset.allocation}%
                    </div>
                  </td>
                  <td className="hidden sm:table-cell px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-right font-mono text-sm sm:text-base">
                    ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-right font-mono font-bold text-sm sm:text-base">
                    ${asset.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="hidden md:table-cell px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-right">
                    <div 
                      className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs sm:text-sm font-medium"
                      style={{ 
                        backgroundColor: asset.change24h >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: asset.change24h >= 0 ? 'var(--success)' : 'var(--danger)'
                      }}
                    >
                      {asset.change24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span className="font-mono">{asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AssetList;