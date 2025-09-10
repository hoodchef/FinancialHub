'use client';

import { useState } from 'react';

export default function SearchBar() {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const popularStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 175.43, change: 1.2 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 138.21, change: -0.8 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 2.1 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 127.74, change: 0.5 },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 454.68, change: 3.2 },
  ];

  const filteredStocks = search 
    ? popularStocks.filter(stock => 
        stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
        stock.name.toLowerCase().includes(search.toLowerCase())
      )
    : popularStocks.slice(0, 3);

  return (
    <div className="relative">
      <div className="relative">
        <svg 
          className="absolute left-3 top-2.5 w-4 h-4 text-gray-400"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
          placeholder="Search stocks..."
          className="w-80 pl-10 pr-4 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
        />
      </div>
      
      {isOpen && (
        <div className="absolute top-full mt-1 w-full bg-white rounded-lg shadow-xl border border-gray-200 py-2 max-h-96 overflow-y-auto">
          {search && filteredStocks.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-500">No results found</div>
          ) : (
            <>
              {search && (
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
                  Search Results
                </div>
              )}
              {filteredStocks.map((stock) => (
                <button
                  key={stock.symbol}
                  className="w-full px-4 py-2 hover:bg-gray-50 flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-bold text-blue-600">
                        {stock.symbol.substring(0, 2)}
                      </span>
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-sm text-gray-900">{stock.symbol}</div>
                      <div className="text-xs text-gray-500">{stock.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">${stock.price}</div>
                    <div className={`text-xs font-medium ${
                      stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stock.change >= 0 ? '+' : ''}{stock.change}%
                    </div>
                  </div>
                </button>
              ))}
              {!search && (
                <div className="px-4 py-2 border-t border-gray-100">
                  <button className="text-xs font-medium text-blue-600 hover:text-blue-700">
                    View all stocks →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
