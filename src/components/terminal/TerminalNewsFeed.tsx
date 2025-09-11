'use client';

import NewsFeed from '@/components/dashboard/NewsFeed';

export default function TerminalNewsFeed() {
  return (
    <div className="bg-black text-white border border-white/20 h-full overflow-y-auto">
      <NewsFeed />
    </div>
  );
}
