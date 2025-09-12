import TerminalHeader from '@/components/terminal/TerminalHeader';
import TickerTape from '@/components/terminal/TickerTape';
import TerminalNewsFeed from '@/components/terminal/TerminalNewsFeed';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <TerminalHeader />
      <TickerTape />
      <main className="max-w-7xl mx-auto p-4">
        <TerminalNewsFeed />
      </main>
    </div>
  );
}
