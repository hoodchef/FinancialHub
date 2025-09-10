'use client';

import { useState, useEffect } from 'react';
import { marketDataAPI } from '../../lib/api/marketData';

export default function MarketOverview() {
  const [indices, setIndices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const data = await marketDataAPI.getMarketIndices();
      setIndices(data.filter(d => d !== null));
      setLoading(false);
    } catch (error) {
      console.error('Error loading indices:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-2 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Market Overview</h2>
        <p className="text-sm text-gray-500 mt-1">Major indices performance</p>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {indices.map((index) => (
            <div 
              key={index.symbol}
              className="p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-semibold text-gray-900">{index.symbol}</div>
                  <div className="text-sm text-gray-500">{index.name}</div>
                </div>
                <div className={`px-2 py-1 rounded text-sm font-medium ${
                  index.changePercent >= 0 
                    ? 'bg-green-50 text-green-700' 
                    : 'bg-red-50 text-red-700'
                }`}>
                  {index.changePercent >= 0 ? '+' : ''}{index.changePercent?.toFixed(2)}%
                </div>
              </div>
              
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-semibold text-gray-900">
                  ${index.price?.toFixed(2)}
                </span>
                <span className={`text-sm font-medium ${
                  index.change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {index.change >= 0 ? '▲' : '▼'} {Math.abs(index.change)?.toFixed(2)}
                </span>
              </div>
              
              <div className="mt-3 flex justify-between text-xs text-gray-500">
                <span>H: ${index.high?.toFixed(2)}</span>
                <span>L: ${index.low?.toFixed(2)}</span>
                <span>O: ${index.open?.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
