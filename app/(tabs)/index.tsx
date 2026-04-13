import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Font, Spacing, Radius, Shadow } from '../../utils/theme';
import { SkeletonCard } from '../../components/SkeletonCard';
import { TradeCard } from '../../components/TradeCard';
import { EmptyState } from '../../components/EmptyState';
import { useState } from 'react';
import { Trade } from '../../types';

const MOCK_TRADES: Trade[] = [
  { id: '1', userId: 'mock', symbol: 'BTC/USDT', market: 'crypto', direction: 'LONG', entryPrice: 60000, exitPrice: 63000, quantity: 0.1, leverage: 5, status: 'closed', pnl: 1500, pnlPercent: 2.5, pnlInCurrency: 1500, emotion: 'confident', notes: '', strategyRespected: true, rulesViolated: [], openDate: null as any, closeDate: null as any, stopLoss: null, takeProfit: null, screenshotURL: null },
  { id: '2', userId: 'mock', symbol: 'EUR/USD', market: 'forex', direction: 'SHORT', entryPrice: 1.085, exitPrice: 1.080, quantity: 10000, leverage: 10, status: 'closed', pnl: 500, pnlPercent: 0.46, pnlInCurrency: 500, emotion: 'calm', notes: '', strategyRespected: true, rulesViolated: [], openDate: null as any, closeDate: null as any, stopLoss: null, takeProfit: null, screenshotURL: null },
  { id: '3', userId: 'mock', symbol: 'AAPL', market: 'stock', direction: 'LONG', entryPrice: 180, exitPrice: null, quantity: 50, leverage: 1, status: 'open', pnl: null, pnlPercent: null, pnlInCurrency: null, emotion: 'neutral', notes: '', strategyRespected: false, rulesViolated: [], openDate: null as any, closeDate: null, stopLoss: 175, takeProfit: 190, screenshotURL: null },
];

const DISCIPLINE_SCORE = 78;

function getDisciplineBadge(score: number) {
  if (score >= 90) return { label: 'Elite Trader', color: Colors.green };
  if (score >= 70) return { label: 'Discipliné', color: Colors.green };
  if (score >= 50) return { label: 'À améliorer', color: Colors.gold };
  return { label: 'Danger Zone', color: Colors.red };
}

export default function DashboardScreen() {
  const [isLoading] = useState(false);

  const openTrades = MOCK_TRADES.filter(t => t.status === 'open');
  const closedTrades = MOCK_TRADES.filter(t => t.status === 'closed');
  const totalPnl = closedTrades.reduce((sum, t) => sum + (t.pnl ?? 0), 0);
  const wins = closedTrades.filter(t => (t.pnl ?? 0) > 0).length;
  const winRate = closedTrades.length > 0 ? Math.round((wins / closedTrades.length) * 100) : 0;
  const badge = getDisciplineBadge(DISCIPLINE_SCORE);
  const today = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ padding: Spacing.md }}>
          <SkeletonCard height={100} style={{ marginBottom: Spacing.sm }} />
          <SkeletonCard height={80} style={{ marginBottom: Spacing.sm }} />
          <SkeletonCard height={120} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bonjour, Trader 👋</Text>
            <Text style={styles.date}>{today}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>YT</Text>
          </View>
        </View>

        {/* P&L du jour */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>P&L DU JOUR</Text>
          <Text style={[styles.pnlBig, { color: totalPnl >= 0 ? Colors.green : Colors.red }]}>
            {totalPnl >= 0 ? '+' : ''}{totalPnl.toLocaleString('fr-FR')} $
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{closedTrades.length}</Text>
              <Text style={styles.statLabel}>Trades</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: Colors.green }]}>{winRate}%</Text>
              <Text style={styles.statLabel}>Win Rate</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{openTrades.length}</Text>
              <Text style={styles.statLabel}>Ouverts</Text>
            </View>
          </View>
        </View>

        {/* Score Discipline */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>SCORE DISCIPLINE</Text>
            <View style={[styles.pill, { backgroundColor: badge.color + '26' }]}>
              <Text style={[styles.pillText, { color: badge.color }]}>{badge.label}</Text>
            </View>
          </View>
          <Text style={[styles.scoreText, { color: badge.color }]}>{DISCIPLINE_SCORE}/100</Text>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${DISCIPLINE_SCORE}%` as any, backgroundColor: badge.color }]} />
          </View>
        </View>

        {/* Positions ouvertes */}
        <Text style={styles.sectionTitle}>Positions ouvertes</Text>
        {openTrades.length === 0
          ? <EmptyState emoji="💤" title="Aucune position ouverte" subtitle="Tu n'as pas de trade en cours" />
          : openTrades.map(t => <TradeCard key={t.id} trade={t} />)
        }

        {/* Trades récents */}
        <Text style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>Trades récents</Text>
        {closedTrades.slice(0, 3).map(t => <TradeCard key={t.id} trade={t} />)}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.bgPrimary },
  content:      { padding: Spacing.md, paddingBottom: 100 },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  greeting:     { fontFamily: Font.bold, fontSize: 22, color: Colors.textPrimary },
  date:         { fontFamily: Font.regular, fontSize: 13, color: Colors.textSecondary, marginTop: 2, textTransform: 'capitalize' },
  avatar:       { width: 44, height: 44, borderRadius: Radius.full, backgroundColor: Colors.greenDim, borderWidth: 1, borderColor: Colors.green, alignItems: 'center', justifyContent: 'center' },
  avatarText:   { fontFamily: Font.bold, fontSize: 14, color: Colors.green },
  card:         { backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.md, borderWidth: 1, borderColor: Colors.border, ...Shadow.card },
  cardLabel:    { fontFamily: Font.medium, fontSize: 11, color: Colors.textSecondary, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: Spacing.sm },
  pnlBig:       { fontFamily: Font.bold, fontSize: 36, marginBottom: Spacing.md },
  statsRow:     { flexDirection: 'row', alignItems: 'center' },
  statItem:     { flex: 1, alignItems: 'center' },
  statValue:    { fontFamily: Font.bold, fontSize: 18, color: Colors.textPrimary },
  statLabel:    { fontFamily: Font.regular, fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  statDivider:  { width: 1, height: 32, backgroundColor: Colors.border },
  rowBetween:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pill:         { borderRadius: Radius.full, paddingHorizontal: 10, paddingVertical: 4 },
  pillText:     { fontFamily: Font.bold, fontSize: 12 },
  scoreText:    { fontFamily: Font.bold, fontSize: 28, marginVertical: Spacing.sm },
  progressBg:   { height: 8, backgroundColor: Colors.border, borderRadius: Radius.full, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: Radius.full },
  sectionTitle: { fontFamily: Font.semiBold, fontSize: 16, color: Colors.textPrimary, marginBottom: Spacing.sm },
});
