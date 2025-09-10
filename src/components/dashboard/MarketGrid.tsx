'use client';

import { useEffect, useState } from 'react';

interface MarketData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  high: number;
  low: number;
}

export default function MarketGrid() {
  const [markets, setMarkets] = useState<MarketData[]>([
    { symbol: 'SPX', name: 'S&P 500', price: 5021.84, change: 15.45, changePercent: 0.31, volume: '2.1B', high: 5025.18, low: 5006.32 },
    { symbol: 'DJI', name: 'Dow Jones', price: 38852.27, change: -45.12, changePercent: -0.12, volume: '320M', high: 38901.45, low: 38812.00 },
    { symbol: 'IXIC', name: 'NASDAQ', price: 15751.64, change: 123.45, changePercent: 0.79, volume: '4.8B', high: 15762.32, low: 15628.44 },
    { symbol: 'RUT', name: 'Russell 2000', price: 2063.87, change: 8.92, changePercent: 0.43, volume: '1.2B', high: 2068.45, low: 2055.12 },
    { symbol: 'FTSE', name: 'FTSE 100', price: 7706.28, change: -12.34, changePercent: -0.16, volume: '680M', high: 7718.56, low: 7695.00 },
    { symbol: 'N225', name: 'Nikkei 225', price: 38487.24, change: 329.30, changePercent: 0.86, volume: '1.1B', high: 38512.00, low: 38158.34 },
  ]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {markets.map((market) => (
        <div 
          key={market.symbol} 
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-5 border border-gray-800/50 hover:border-gray-700 transition-all hover:shadow-lg hover:shadow-black/50"
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="text-xs text-gray-500 font-bold tracking-wider">{market.symbol}</div>
              <div className="text-sm text-gray-300 mt-1">{market.name}</div>
            </div>
            <div className={`px-2 py-1 rounded text-xs font-bold ${
              market.change >= 0 
                ? 'bg-green-900/30 text-green-400 border border-green-800/50' 
                : 'bg-red-900/30 text-red-400 border border-red-800/50'
            }`}>
              {market.change >= 0 ? '+' : ''}{market.changePercent.toFixed(2)}%
            </div>
          </div>
          
          <div className="my-4">
            <div className="text-2xl font-bold text-white">
              {market.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className={`text-sm mt-1 flex items-center gap-1 ${
              market.change >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              <span className="text-lg">{market.change >= 0 ? '↑' : '↓'}</span>
              <span className="font-mono">{Math.abs(market.change).toFixed(2)}</span>
            </div>
          </div>
          
          <div className="pt-3 border-t border-gray-800/50 grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-gray-500">High</span>
              <div className="text-gray-300 font-mono mt-0.5">{market.high.toFixed(2)}</div>
            </div>
            <div>
              <span className="text-gray-500">Low</span>
              <div className="text-gray-300 font-mono mt-0.5">{market.low.toFixed(2)}</div>
            </div>
            <div className="col-span-2">
              <span className="text-gray-500">Volume</span>
              <div className="text-gray-300 font-mono mt-0.5">{market.volume}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
