import { create } from 'zustand';
import { Trade } from '../types';

interface TradeState {
  trades: Trade[];
  isLoading: boolean;
  error: string | null;
  setTrades: (trades: Trade[]) => void;
  addTrade: (trade: Trade) => void;
  updateTrade: (id: string, updates: Partial<Trade>) => void;
  removeTrade: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useTradeStore = create<TradeState>((set) => ({
  trades: [],
  isLoading: false,
  error: null,

  setTrades: (trades) => set({ trades, isLoading: false }),
  addTrade: (trade) => set((s) => ({ trades: [trade, ...s.trades] })),
  updateTrade: (id, updates) =>
    set((s) => ({
      trades: s.trades.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })),
  removeTrade: (id) =>
    set((s) => ({ trades: s.trades.filter((t) => t.id !== id) })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
