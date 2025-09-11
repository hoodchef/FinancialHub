'use client';

import { useEffect, useState } from 'react';
import { marketDataAPI } from '../../lib/api/marketData';

interface NewsItem {
  id: number;
  headline: string;
  source: string;
  datetime: number;
  url: string;
}

export default function TerminalNewsFeed() {
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    const loadNews = async () => {
      try {
        const data = await marketDataAPI.getLatestNews();
        if (isMounted) setNews(data);
      } catch (error) {
        console.error('Error loading news:', error);
      }
    };

    loadNews();
    const interval = setInterval(loadNews, 1000 * 60 * 5); // Refresh every 5 minutes
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-black text-green-400 font-mono border border-green-700 rounded-md p-4 h-72 overflow-y-auto">
      {news.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block mb-4 last:mb-0 hover:text-green-300"
        >
          <div>{item.headline}</div>
          <div className="text-xs text-gray-500 mt-1">
            {item.source} • {formatTime(item.datetime)}
          </div>
        </a>
      ))}
    </div>
  );
}

=======
import NewsFeed from '@/components/dashboard/NewsFeed';

export default function TerminalNewsFeed() {
  return (
    <div className="bg-black text-white border border-white/20 h-full overflow-y-auto">
      <NewsFeed />
    </div>
  );
}
main
