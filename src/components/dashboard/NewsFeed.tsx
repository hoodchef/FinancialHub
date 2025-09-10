'use client';

import { useEffect, useState } from 'react';

interface NewsItem {
  id: number;
  headline: string;
  summary: string;
  source: string;
  datetime: number;
  url: string;
  category?: string;
}

export default function NewsFeed() {
  const [news, setNews] = useState<NewsItem[]>([
    {
      id: 1,
      headline: "Fed Signals Potential Rate Changes as Inflation Data Improves",
      summary: "Federal Reserve officials indicate possible policy shifts in upcoming meetings as inflation shows signs of cooling.",
      source: "Reuters",
      datetime: Date.now() / 1000,
      url: "#",
      category: "economy"
    },
    {
      id: 2,
      headline: "Tech Stocks Rally on Strong Earnings Reports",
      summary: "Major technology companies beat analyst expectations in Q4, driving broader market gains.",
      source: "Bloomberg",
      datetime: Date.now() / 1000 - 3600,
      url: "#",
      category: "technology"
    },
    {
      id: 3,
      headline: "Oil Prices Surge Amid Middle East Tensions",
      summary: "Crude oil futures jump 3% as geopolitical concerns mount in key production regions.",
      source: "CNBC",
      datetime: Date.now() / 1000 - 7200,
      url: "#",
      category: "commodities"
    },
    {
      id: 4,
      headline: "Dollar Strengthens Against Major Currencies",
      summary: "USD index reaches three-month high on positive economic data and rate expectations.",
      source: "Financial Times",
      datetime: Date.now() / 1000 - 10800,
      url: "#",
      category: "forex"
    },
    {
      id: 5,
      headline: "Asian Markets Close Mixed as Investors Await Policy Updates",
      summary: "Nikkei up 0.5%, Hang Seng down 0.3% in volatile trading session ahead of central bank meetings.",
      source: "WSJ",
      datetime: Date.now() / 1000 - 14400,
      url: "#",
      category: "markets"
    }
  ]);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) {
      const mins = Math.floor(diff / (1000 * 60));
      return `${mins}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getSourceColor = (source: string) => {
    const colors: Record<string, string> = {
      'Reuters': 'text-orange-400 bg-orange-900/20',
      'Bloomberg': 'text-blue-400 bg-blue-900/20',
      'CNBC': 'text-purple-400 bg-purple-900/20',
      'WSJ': 'text-yellow-400 bg-yellow-900/20',
      'Financial Times': 'text-pink-400 bg-pink-900/20',
    };
    return colors[source] || 'text-gray-400 bg-gray-900/20';
  };

  const getCategoryColor = (category?: string) => {
    const colors: Record<string, string> = {
      'economy': 'bg-blue-900/20 text-blue-400 border-blue-800/50',
      'technology': 'bg-purple-900/20 text-purple-400 border-purple-800/50',
      'commodities': 'bg-yellow-900/20 text-yellow-400 border-yellow-800/50',
      'forex': 'bg-green-900/20 text-green-400 border-green-800/50',
      'markets': 'bg-orange-900/20 text-orange-400 border-orange-800/50',
    };
    return colors[category || ''] || 'bg-gray-900/20 text-gray-400 border-gray-800/50';
  };

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-4 space-y-3">
      {news.map((item: NewsItem, index: number) => (
        <div 
          key={item.id || index} 
          className="bg-gradient-to-r from-gray-900/50 to-gray-950/50 rounded-lg p-4 border border-gray-800/30 hover:border-gray-700/50 transition-all cursor-pointer group hover:shadow-md hover:shadow-black/30"
        >
          <div className="flex items-start justify-between mb-2">
            <span className={`text-xs font-bold px-2 py-1 rounded ${getSourceColor(item.source)}`}>
              {item.source}
            </span>
            <span className="text-xs text-gray-500">
              {formatTime(item.datetime)}
            </span>
          </div>
          
          <h3 className="text-sm font-semibold text-gray-100 mb-2 group-hover:text-blue-400 transition-colors leading-tight">
            {item.headline}
          </h3>
          
          <p className="text-xs text-gray-400 leading-relaxed mb-2">
            {item.summary}
          </p>
          
          {item.category && (
            <span className={`inline-block text-xs px-2 py-1 rounded border ${getCategoryColor(item.category)}`}>
              {item.category.toUpperCase()}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
