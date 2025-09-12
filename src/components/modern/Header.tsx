'use client';

import { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import { marketDataAPI } from '../../lib/api/marketData';

export default function Header() {
  const [indices, setIndices] = useState<any[]>([]);
  const [metals, setMetals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    loadMarketData();
    const interval = setInterval(loadMarketData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const update = () => setCurrentTime(new Date().toLocaleTimeString());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const loadMarketData = async () => {
    try {
      // Get major indices
      const indexSymbols = [
        { symbol: 'SPY', name: 'S&P 500' },
        { symbol: 'QQQ', name: 'NASDAQ' },
        { symbol: 'DIA', name: 'DOW' },
      ];
      
      // Get commodities
      const commoditySymbols = [
        { symbol: 'GLD', name: 'Gold' },
        { symbol: 'SLV', name: 'Silver' },
        { symbol: 'USO', name: 'Oil' },
      ];

      const indexPromises = indexSymbols.map(async (index) => {
        const quote = await marketDataAPI.getRealTimeQuote(index.symbol);
        return quote ? { ...index, ...quote } : null;
      });

      const commodityPromises = commoditySymbols.map(async (commodity) => {
        const quote = await marketDataAPI.getRealTimeQuote(commodity.symbol);
        return quote ? { ...commodity, ...quote } : null;
      });

      const [indexData, commodityData] = await Promise.all([
        Promise.all(indexPromises),
        Promise.all(commodityPromises)
      ]);

      setIndices(indexData.filter(d => d !== null));
      setMetals(commodityData.filter(d => d !== null));
      setLoading(false);
    } catch (error) {
      console.error('Error loading header data:', error);
      setLoading(false);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Logo and Search */}
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">
              Finance<span className="text-blue-600">Hub</span>
            </h1>
          </div>
          <div className="hidden md:block">
            <SearchBar />
          </div>
        </div>
        {/* Current time */}
        <div
          className="hidden md:block font-mono text-sm text-gray-600"
          suppressHydrationWarning
        >
          {currentTime}
        </div>

        {/* Right side - Market Indices Box */}
        <div className="hidden lg:flex items-center bg-gray-50 rounded-lg px-4 py-2 border border-gray-200">
            {loading ? (
              <div className="flex items-center space-x-6 animate-pulse">
                {[1, 2, 3].map(i => (
                  <div key={i} className="space-y-1">
                    <div className="h-3 w-12 bg-gray-200 rounded"></div>
                    <div className="h-4 w-16 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                {/* Indices Section */}
                <div className="flex items-center space-x-4 pr-4 border-r border-gray-300">
                  {indices.map((index) => (
                    <div key={index.symbol} className="text-xs">
                      <div className="text-gray-500 font-medium">{index.name}</div>
                      <div className="flex items-center space-x-1">
                        <span className="font-semibold text-gray-900">
                          {index.price?.toFixed(2)}
                        </span>
                        <span className={`font-medium ${
                          index.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {index.changePercent >= 0 ? '↑' : '↓'}
                          {Math.abs(index.changePercent)?.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Commodities Section */}
                <div className="flex items-center space-x-4 pl-4">
                  {metals.map((metal) => (
                    <div key={metal.symbol} className="text-xs">
                      <div className="text-gray-500 font-medium">{metal.name}</div>
                      <div className="flex items-center space-x-1">
                        <span className="font-semibold text-gray-900">
                          {metal.price?.toFixed(2)}
                        </span>
                        <span className={`font-medium ${
                          metal.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {metal.changePercent >= 0 ? '↑' : '↓'}
                          {Math.abs(metal.changePercent)?.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation bar */}
      <div className="border-t border-gray-100 bg-gray-50">
        <div className="px-4 lg:px-6">
          <nav className="flex space-x-8 h-12 items-center">
            <a href="#" className="text-sm font-medium text-blue-600 border-b-2 border-blue-600 pb-3">
              Markets
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 pb-3">
              Stocks
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 pb-3">
              Crypto
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 pb-3">
              Watchlist
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 pb-3">
              Portfolio
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 pb-3">
              News
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
