import { create } from 'zustand';
import { MarketData } from '../types';

interface MarketState {
  markets: MarketData[];
  watchlist: string[];          // symboles favoris de l'utilisateur
  isLoading: boolean;
  lastUpdated: number | null;
  setMarkets: (markets: MarketData[]) => void;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  setLoading: (loading: boolean) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  markets: [],
  watchlist: ['BTC', 'ETH', 'EUR/USD', 'XAU/USD', '^GSPC'],
  isLoading: false,
  lastUpdated: null,

  setMarkets: (markets) => set({ markets, isLoading: false, lastUpdated: Date.now() }),
  addToWatchlist: (symbol) =>
    set((s) => ({ watchlist: [...new Set([...s.watchlist, symbol])] })),
  removeFromWatchlist: (symbol) =>
    set((s) => ({ watchlist: s.watchlist.filter((w) => w !== symbol) })),
  setLoading: (isLoading) => set({ isLoading }),
}));
