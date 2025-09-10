'use client';

import { useState } from 'react';
import Header from '../components/modern/Header';
import MarketOverview from '../components/modern/MarketOverview';
import TrendingStocks from '../components/modern/TrendingStocks';
import NewsPanel from '../components/modern/NewsPanel';
import CryptoTracker from '../components/modern/CryptoTracker';

export default function HomePage() {
  const [selectedView, setSelectedView] = useState('markets');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* New Professional Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedView === 'markets' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <MarketOverview />
              <TrendingStocks />
            </div>
            <div>
              <NewsPanel />
            </div>
          </div>
        )}

        {selectedView === 'stocks' && (
          <div>
            <TrendingStocks fullPage />
          </div>
        )}

        {selectedView === 'crypto' && (
          <div>
            <CryptoTracker />
          </div>
        )}

        {selectedView === 'news' && (
          <div>
            <NewsPanel fullPage />
          </div>
        )}
      </main>
    </div>
  );
}
