'use client';

import { useState, useEffect } from 'react';
import { marketDataAPI } from '../../lib/api/marketData';

interface Props {
  fullPage?: boolean;
}

export default function TrendingStocks({ fullPage = false }: Props) {
  const [stocks, setStocks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const data = await marketDataAPI.getTrendingStocks();
      setStocks(data.filter(d => d !== null));
      setLoading(false);
    } catch (error) {
      console.error('Error loading stocks:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Trending Stocks</h2>
        <p className="text-sm text-gray-500 mt-1">Most active stocks today</p>
      </div>
      
      <div className="divide-y divide-gray-200">
        {stocks.slice(0, fullPage ? stocks.length : 5).map((stock) => (
          <div 
            key={stock.symbol}
            className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-600">
                    {stock.symbol?.substring(0, 2)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{stock.symbol}</div>
                  <div className="text-sm text-gray-500">Technology</div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="font-semibold text-gray-900">
                  ${stock.price?.toFixed(2)}
                </div>
                <div className={`text-sm font-medium ${
                  stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent?.toFixed(2)}%
                </div>
              </div>
              
              <div className="hidden sm:block w-32">
                <div className="h-8">
                  {/* Mini chart placeholder */}
                  <svg className="w-full h-full" viewBox="0 0 100 30">
                    <polyline
                      fill="none"
                      stroke={stock.changePercent >= 0 ? '#10b981' : '#ef4444'}
                      strokeWidth="2"
                      points="0,20 20,15 40,18 60,10 80,14 100,8"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {!fullPage && (
        <div className="p-4 border-t border-gray-200">
          <button className="w-full text-center text-sm font-medium text-blue-600 hover:text-blue-700">
            View all stocks →
          </button>
        </div>
      )}
    </div>
  );
}
