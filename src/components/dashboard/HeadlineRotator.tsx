'use client';

import { useEffect, useState } from 'react';

interface Headline {
  id: number;
  text: string;
  priority: 'BREAKING' | 'ALERT' | 'UPDATE' | 'NEWS';
}

export default function HeadlineRotator() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const headlines: Headline[] = [
    { id: 1, text: "Federal Reserve maintains interest rates at 5.25-5.50% amid cooling inflation", priority: 'BREAKING' },
    { id: 2, text: "S&P 500 reaches new all-time high, closes above 5,000 for first time", priority: 'ALERT' },
    { id: 3, text: "Apple announces $110 billion share buyback program, largest in company history", priority: 'UPDATE' },
    { id: 4, text: "Crude oil prices surge 4% on OPEC+ production cut extension", priority: 'NEWS' },
    { id: 5, text: "Bitcoin rallies past $70,000 as institutional adoption accelerates", priority: 'BREAKING' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % headlines.length);
        setIsVisible(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, [headlines.length]);

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'BREAKING': 
        return 'bg-gradient-to-r from-red-600 to-red-700 animate-pulse shadow-red-900/50';
      case 'ALERT': 
        return 'bg-gradient-to-r from-orange-500 to-orange-600 shadow-orange-900/50';
      case 'UPDATE': 
        return 'bg-gradient-to-r from-blue-500 to-blue-600 shadow-blue-900/50';
      default: 
        return 'bg-gradient-to-r from-gray-600 to-gray-700 shadow-gray-900/50';
    }
  };

  return (
    <div className="px-6 py-4">
      <div className="flex items-center space-x-4">
        <span 
          className={`px-3 py-1.5 text-xs font-black text-white rounded-md shadow-lg ${getPriorityStyle(headlines[currentIndex].priority)}`}
        >
          {headlines[currentIndex].priority}
        </span>
        <div 
          className={`flex-1 text-gray-100 font-medium text-sm transition-opacity duration-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {headlines[currentIndex].text}
        </div>
        <div className="flex space-x-1.5">
          {headlines.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex 
                  ? 'bg-blue-400 w-8 shadow-lg shadow-blue-400/50' 
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
