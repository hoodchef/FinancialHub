'use client';
import { useState, useEffect } from 'react';
import { marketDataAPI } from '../../lib/api/marketData';

interface AssetQuote {
  symbol: string;
  name: string;
  price?: number;
  changePercent?: number;
}

const ASSETS: AssetQuote[] = [
  { symbol: 'SPY', name: 'S&P 500' },
  { symbol: 'GLD', name: 'Gold' },
  { symbol: 'QQQ', name: 'NASDAQ' },
  { symbol: 'DIA', name: 'Dow' },
  { symbol: 'USO', name: 'Oil' }
];


export default function TerminalHeader() {
  const [quotes, setQuotes] = useState<AssetQuote[]>([]);

  const loadQuotes = async () => {
    const data = await Promise.all(
      ASSETS.map(async (asset) => {
        const quote = await marketDataAPI.getRealTimeQuote(asset.symbol);
        return quote ? { ...asset, ...quote } : asset;
      })
    );
    setQuotes(data);
  };

  useEffect(() => {
    loadQuotes();
    const interval = setInterval(loadQuotes, 30000); // Refresh every ~30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 text-gray-200 font-mono text-xs px-4 py-2 flex space-x-6 overflow-x-auto">
      {quotes.map((asset) => (
        <div key={asset.symbol} className="flex space-x-2 items-baseline">
          <span>{asset.name}</span>
          {asset.price !== undefined ? (
            <>
              <span>{asset.price.toFixed(2)}</span>
              <span
                className={
                  (asset.changePercent ?? 0) >= 0
                    ? 'text-green-400'
                    : 'text-red-400'
                }
              >
                {(asset.changePercent ?? 0) >= 0 ? '↑' : '↓'}
                {Math.abs(asset.changePercent ?? 0).toFixed(2)}%
              </span>
            </>
          ) : (
            <span className="text-gray-500">N/A</span>
          )}
        </div>
      ))}
    </div>
  );
}

import HeadlineRotator from '@/components/dashboard/HeadlineRotator';


export default function TerminalHeader() {
  const [quotes, setQuotes] = useState<AssetQuote[]>([]);

  const loadQuotes = async () => {
    const data = await Promise.all(
      ASSETS.map(async (asset) => {
        const quote = await marketDataAPI.getRealTimeQuote(asset.symbol);
        return quote ? { ...asset, ...quote } : asset;
      })
    );
    setQuotes(data);
  };

  useEffect(() => {
    loadQuotes();
    const interval = setInterval(loadQuotes, 30000); // Refresh every ~30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 text-gray-200 font-mono text-xs px-4 py-2 flex space-x-6 overflow-x-auto">
      {quotes.map((asset) => (
        <div key={asset.symbol} className="flex space-x-2 items-baseline">
          <span>{asset.name}</span>
          {asset.price !== undefined ? (
            <>
              <span>{asset.price.toFixed(2)}</span>
              <span
                className={
                  (asset.changePercent ?? 0) >= 0
                    ? 'text-green-400'
                    : 'text-red-400'
                }
              >
                {(asset.changePercent ?? 0) >= 0 ? '↑' : '↓'}
                {Math.abs(asset.changePercent ?? 0).toFixed(2)}%
              </span>
            </>
          ) : (
            <span className="text-gray-500">N/A</span>
          )}
        </div>
      ))}
    </div>
  );
}