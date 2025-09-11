'use client';

import MarketGrid from '@/components/dashboard/MarketGrid';

export default function MarketSummary() {
  return (
    <div className="bg-black text-white border border-white/20 p-4 h-full overflow-y-auto">
      <MarketGrid />
    </div>
  );
}
