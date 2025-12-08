import { useState, useEffect } from 'react';
import Header from './components/Header';
import PortfolioOverview from './components/PortfolioOverview';
import AssetList from './components/AssetList';
import RecentTransactions from './components/RecentTransactions';

function App() {
  const [portfolioData, setPortfolioData] = useState({
    totalBalance: 0,
    change24h: 0,
    changePercent: 0,
    assets: [],
    transactions: []
  });

  useEffect(() => {
    const mockData = {
      totalBalance: 47832.45,
      change24h: 2341.23,
      changePercent: 5.14,
      assets: [
        {
          id: 1,
          symbol: 'ETH',
          name: 'Ethereum',
          balance: 12.5,
          price: 2234.56,
          value: 27932.00,
          change24h: 3.45,
          allocation: 58.4
        },
        {
          id: 2,
          symbol: 'BTC',
          name: 'Bitcoin',
          balance: 0.25,
          price: 43521.30,
          value: 10880.33,
          change24h: -1.23,
          allocation: 22.7
        },
        {
          id: 3,
          symbol: 'USDC',
          name: 'USD Coin',
          balance: 5000,
          price: 1.00,
          value: 5000.00,
          change24h: 0.01,
          allocation: 10.5
        },
        {
          id: 4,
          symbol: 'LINK',
          name: 'Chainlink',
          balance: 250,
          price: 16.08,
          value: 4020.12,
          change24h: 7.89,
          allocation: 8.4
        }
      ],
      transactions: [
        {
          id: 1,
          type: 'receive',
          asset: 'ETH',
          amount: 2.5,
          value: 5586.40,
          timestamp: new Date(Date.now() - 3600000),
          hash: '0x1a2b3c...'
        },
        {
          id: 2,
          type: 'send',
          asset: 'USDC',
          amount: 1000,
          value: 1000.00,
          timestamp: new Date(Date.now() - 7200000),
          hash: '0x4d5e6f...'
        },
        {
          id: 3,
          type: 'swap',
          asset: 'BTC → ETH',
          amount: 0.05,
          value: 2176.07,
          timestamp: new Date(Date.now() - 14400000),
          hash: '0x7g8h9i...'
        },
        {
          id: 4,
          type: 'receive',
          asset: 'LINK',
          amount: 100,
          value: 1608.00,
          timestamp: new Date(Date.now() - 21600000),
          hash: '0xjklmno...'
        }
      ]
    };

    setPortfolioData(mockData);
  }, []);

  const refreshData = () => {
    const mockData = {
      totalBalance: 47832.45,
      change24h: 2341.23,
      changePercent: 5.14,
      assets: [
        {
          id: 1,
          symbol: 'ETH',
          name: 'Ethereum',
          balance: 12.5,
          price: 2234.56,
          value: 27932.00,
          change24h: 3.45,
          allocation: 58.4
        },
        {
          id: 2,
          symbol: 'BTC',
          name: 'Bitcoin',
          balance: 0.25,
          price: 43521.30,
          value: 10880.33,
          change24h: -1.23,
          allocation: 22.7
        },
        {
          id: 3,
          symbol: 'USDC',
          name: 'USD Coin',
          balance: 5000,
          price: 1.00,
          value: 5000.00,
          change24h: 0.01,
          allocation: 10.5
        },
        {
          id: 4,
          symbol: 'LINK',
          name: 'Chainlink',
          balance: 250,
          price: 16.08,
          value: 4020.12,
          change24h: 7.89,
          allocation: 8.4
        }
      ],
      transactions: [
        {
          id: 1,
          type: 'receive',
          asset: 'ETH',
          amount: 2.5,
          value: 5586.40,
          timestamp: new Date(Date.now() - 3600000),
          hash: '0x1a2b3c...'
        },
        {
          id: 2,
          type: 'send',
          asset: 'USDC',
          amount: 1000,
          value: 1000.00,
          timestamp: new Date(Date.now() - 7200000),
          hash: '0x4d5e6f...'
        },
        {
          id: 3,
          type: 'swap',
          asset: 'BTC → ETH',
          amount: 0.05,
          value: 2176.07,
          timestamp: new Date(Date.now() - 14400000),
          hash: '0x7g8h9i...'
        },
        {
          id: 4,
          type: 'receive',
          asset: 'LINK',
          amount: 100,
          value: 1608.00,
          timestamp: new Date(Date.now() - 21600000),
          hash: '0xjklmno...'
        }
      ]
    };
    setPortfolioData(mockData);
  };

  return (
    <div className="min-h-screen grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-purple-900/10 pointer-events-none"></div>
      
      <div className="relative z-10">
        <Header onRefresh={refreshData} />
        
        <main className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="space-y-6 sm:space-y-8">
            <PortfolioOverview 
              totalBalance={portfolioData.totalBalance}
              change24h={portfolioData.change24h}
              changePercent={portfolioData.changePercent}
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="lg:col-span-2">
                <AssetList assets={portfolioData.assets} />
              </div>
              
              <div className="lg:col-span-1">
                <RecentTransactions transactions={portfolioData.transactions} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;