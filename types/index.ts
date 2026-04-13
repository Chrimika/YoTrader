import { Timestamp } from 'firebase/firestore';

// ─── UTILISATEUR ──────────────────────────────────────────────────────────────

export type Subscription = 'free' | 'pro';

export type Currency = 'USD' | 'EUR' | 'XAF' | 'GBP';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string | null;
  createdAt: Timestamp;
  subscription: Subscription;
  defaultCurrency: Currency;
  totalCapital: number;
  riskPerTrade: number; // en %
}

// ─── TRADES ───────────────────────────────────────────────────────────────────

export type Market = 'crypto' | 'forex' | 'stock' | 'index' | 'commodity';

export type Direction = 'LONG' | 'SHORT';

export type TradeStatus = 'open' | 'closed' | 'cancelled';

export type Emotion = 'calm' | 'fomo' | 'fear' | 'confident' | 'neutral';

export interface Trade {
  id: string;
  userId: string;

  // Instrument
  symbol: string;           // ex: BTC/USDT, EUR/USD, AAPL
  market: Market;
  direction: Direction;

  // Entrée / Sortie
  entryPrice: number;
  exitPrice: number | null;
  stopLoss: number | null;
  takeProfit: number | null;
  leverage: number;         // 1 par défaut
  quantity: number;         // lotSize / shares / qty

  // Dates & statut
  openDate: Timestamp;
  closeDate: Timestamp | null;
  status: TradeStatus;

  // P&L (calculé automatiquement)
  pnl: number | null;
  pnlPercent: number | null;
  pnlInCurrency: number | null;

  // Stratégie
  strategyRespected: boolean;
  rulesViolated: string[];  // IDs des règles violées

  // Journal
  screenshotURL: string | null;
  emotion: Emotion;
  notes: string;
}

// ─── STRATÉGIE ────────────────────────────────────────────────────────────────

export type TradingSession = 'london' | 'newyork' | 'asian' | 'sydney';

export interface StrategyRule {
  id: string;
  label: string;
  enabled: boolean;
}

export interface Strategy {
  id: string;
  userId: string;
  name: string;
  hardRules: StrategyRule[];  // bloquantes
  softRules: StrategyRule[];  // rappels
  allowedMarkets: Market[];
  allowedSessions: TradingSession[];
  maxLeverage: number;
  maxLossPerDay: number;      // en %
  maxTradesPerDay: number;
  minRiskReward: number;      // ex: 1.5 pour 1:1.5
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ─── STATISTIQUES ─────────────────────────────────────────────────────────────

export type StatPeriod = 'daily' | 'weekly' | 'monthly' | 'all';

export interface TraderStats {
  period: StatPeriod;
  totalTrades: number;
  winRate: number;            // en %
  totalPnl: number;
  bestTrade: number;
  worstTrade: number;
  disciplineScore: number;    // 0-100
  averageRR: number;          // Risk/Reward moyen
  profitFactor: number;
  maxDrawdown: number;
}

// ─── MARCHÉS ──────────────────────────────────────────────────────────────────

export interface MarketData {
  symbol: string;
  name: string;
  lastPrice: number;
  change24h: number;
  changePercent: number;
  high24h: number;
  low24h: number;
  volume: number;
  market: Market;
  updatedAt: number;          // timestamp ms pour le cache
}
