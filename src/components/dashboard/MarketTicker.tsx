'use client';

import { useEffect, useState } from 'react';

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

export default function MarketTicker() {
  const [tickers, setTickers] = useState<TickerItem[]>([
    { symbol: 'SPY', price: 450.32, change: 2.15, changePercent: 0.48 },
    { symbol: 'QQQ', price: 385.67, change: -1.23, changePercent: -0.32 },
    { symbol: 'DIA', price: 350.45, change: 0.89, changePercent: 0.25 },
    { symbol: 'VIX', price: 14.32, change: -0.45, changePercent: -3.04 },
    { symbol: 'GLD', price: 185.23, change: 1.12, changePercent: 0.61 },
    { symbol: 'TLT', price: 95.67, change: -0.34, changePercent: -0.35 },
    { symbol: 'USO', price: 78.45, change: 2.34, changePercent: 3.07 },
    { symbol: 'EUR/USD', price: 1.0923, change: 0.0012, changePercent: 0.11 },
  ]);

  return (
    <div className="bg-black text-green-400 py-2 overflow-hidden border-b border-gray-800">
      <div className="animate-scroll-left whitespace-nowrap">
        {[...tickers, ...tickers].map((ticker, index) => (
          <span key={index} className="inline-block mx-6 font-mono text-sm">
            <span className="text-gray-400">{ticker.symbol}</span>
            <span className="mx-2">{ticker.price.toFixed(2)}</span>
            <span className={ticker.change >= 0 ? 'text-green-400' : 'text-red-400'}>
              {ticker.change >= 0 ? '▲' : '▼'} {Math.abs(ticker.changePercent).toFixed(2)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
