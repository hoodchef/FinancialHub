'use client';

import { useState, useEffect } from 'react';
import { marketDataAPI } from '../../lib/api/marketData';

interface Props {
  fullPage?: boolean;
}

export default function NewsPanel({ fullPage = false }: Props) {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      const data = await marketDataAPI.getLatestNews();
      setNews(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading news:', error);
      setLoading(false);
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Latest News</h2>
        <p className="text-sm text-gray-500 mt-1">Market news and updates</p>
      </div>
      
      <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
        {news.slice(0, fullPage ? news.length : 5).map((item, index) => (
          <article 
            key={item.id || index}
            className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            {item.image && fullPage && (
              <img 
                src={item.image} 
                alt={item.headline}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
            )}
            <div className="flex items-start justify-between mb-1">
              <span className="text-xs font-medium text-blue-600">
                {item.source}
              </span>
              <span className="text-xs text-gray-500">
                {formatTime(item.datetime)}
              </span>
            </div>
            <h3 className="font-medium text-gray-900 mb-1 line-clamp-2 hover:text-blue-600 transition-colors">
              {item.headline}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2">
              {item.summary}
            </p>
          </article>
        ))}
      </div>
      
      {!fullPage && (
        <div className="p-4 border-t border-gray-200">
          <button className="w-full text-center text-sm font-medium text-blue-600 hover:text-blue-700">
            More news →
          </button>
        </div>
      )}
    </div>
  );
}
