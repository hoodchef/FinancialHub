'use client';

import HeadlineRotator from '@/components/dashboard/HeadlineRotator';

export default function TerminalHeader() {
  return (
    <header className="bg-black text-white border-b border-white/20">
      <div className="max-w-7xl mx-auto">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold">FinancialHub Terminal</h1>
        </div>
        <HeadlineRotator />
      </div>
    </header>
  );
}
