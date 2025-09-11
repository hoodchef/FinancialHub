'use client';

import { useEffect, useState } from 'react';
import { marketDataAPI } from '@/lib/api/marketData';

interface Quote {
  symbol: string;
  price: number;
}

const SYMBOLS = ['SPX', 'GOLD', 'NDX', 'OIL', 'EURUSD'];

export default function TickerTape() {
  const [quotes, setQuotes] = useState<Quote[]>([]);

  useEffect(() => {
    let mounted = true;

    const fetchQuotes = async () => {
      const data = await Promise.all(
        SYMBOLS.map((symbol) => marketDataAPI.getRealTimeQuote(symbol))
      );
      if (mounted) {
        setQuotes(data.filter(Boolean) as Quote[]);
      }
    };

    fetchQuotes();
    const interval = setInterval(fetchQuotes, 30000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="bg-black text-white overflow-hidden">
      <div className="flex whitespace-nowrap ticker-scroll">
        {[...quotes, ...quotes].map((quote, index) => (
          <div key={index} className="px-4 flex-shrink-0">
            {quote.symbol}: {quote.price?.toFixed(2)}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-scroll {
          animation: ticker 30s linear infinite;
        }
      `}</style>
    </div>
  );
}

