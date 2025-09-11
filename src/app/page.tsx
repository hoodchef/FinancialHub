import TerminalHeader from '@/components/terminal/TerminalHeader';
import TickerTape from '@/components/terminal/TickerTape';
import MarketSummary from '@/components/terminal/MarketSummary';
import TerminalNewsFeed from '@/components/terminal/TerminalNewsFeed';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <TerminalHeader />
      <TickerTape />
      <main className="max-w-7xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2 space-y-4">
          <MarketSummary />
        </section>
        <section className="lg:col-span-1 h-full">
          <TerminalNewsFeed />
        </section>
      </main>
    </div>
  );
}
