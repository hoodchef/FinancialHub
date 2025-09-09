import { create } from 'zustand';

interface WatchlistItem {
  symbol: string;
  name: string;
  price?: number;
  change?: number;
}

interface WatchlistStore {
  items: WatchlistItem[];
  addItem: (item: WatchlistItem) => void;
  removeItem: (symbol: string) => void;
}

export const useWatchlistStore = create<WatchlistStore>((set) => ({
  items: [],
  addItem: (item) =>
    set((state) => ({
      items: [...state.items, item],
    })),
  removeItem: (symbol) =>
    set((state) => ({
      items: state.items.filter((item) => item.symbol !== symbol),
    })),
}));
