'use client';

import { useState, useEffect } from 'react';
import { marketDataAPI } from '../../lib/api/marketData';

export default function CryptoTracker() {
  const [cryptos, setCryptos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const data = await marketDataAPI.getCryptoPrices();
      setCryptos(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading crypto:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="animate-pulse space-y-3">
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">Cryptocurrency Prices</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cryptos.map((crypto) => (
          <div 
            key={crypto.symbol}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">
                  {crypto.symbol}
                </h3>
                <p className="text-sm text-gray-500 capitalize">{crypto.symbol.toLowerCase()}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                crypto.changePercent >= 0 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {crypto.changePercent >= 0 ? '↑' : '↓'} {Math.abs(crypto.changePercent).toFixed(2)}%
              </div>
            </div>
            
            <div className="text-3xl font-bold text-gray-900">
              ${crypto.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">24h Change</span>
                <span className={crypto.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {crypto.changePercent >= 0 ? '+' : ''}{crypto.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
