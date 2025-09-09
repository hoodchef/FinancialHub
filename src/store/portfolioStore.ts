import { create } from 'zustand';

interface Holding {
  symbol: string;
  quantity: number;
  avgPrice: number;
  currentPrice?: number;
}

interface PortfolioStore {
  holdings: Holding[];
  addHolding: (holding: Holding) => void;
  removeHolding: (symbol: string) => void;
}

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  holdings: [],
  addHolding: (holding) =>
    set((state) => ({
      holdings: [...state.holdings, holding],
    })),
  removeHolding: (symbol) =>
    set((state) => ({
      holdings: state.holdings.filter((h) => h.symbol !== symbol),
    })),
}));
