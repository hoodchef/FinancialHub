'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';

export default function MarketOverview() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Market Overview</h2>
      <div className="space-y-3">
        <div className="flex justify-between p-3 bg-gray-50 rounded">
          <span>S&P 500</span>
          <span className="text-green-600">+1.2%</span>
        </div>
        <div className="flex justify-between p-3 bg-gray-50 rounded">
          <span>NASDAQ</span>
          <span className="text-green-600">+1.8%</span>
        </div>
        <div className="flex justify-between p-3 bg-gray-50 rounded">
          <span>DOW</span>
          <span className="text-red-600">-0.3%</span>
        </div>
      </div>
    </Card>
  );
}
