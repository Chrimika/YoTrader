import { View, Text, FlatList, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Font, Spacing, Radius, Shadow } from '../../utils/theme';
import { TradeCard } from '../../components/TradeCard';
import { SkeletonCard } from '../../components/SkeletonCard';
import { EmptyState } from '../../components/EmptyState';
import { useState } from 'react';
import { Trade } from '../../types';

const MOCK_TRADES: Trade[] = [
  { id: '1', userId: 'mock', symbol: 'BTC/USDT', market: 'crypto', direction: 'LONG', entryPrice: 60000, exitPrice: 63000, quantity: 0.1, leverage: 5, status: 'closed', pnl: 1500, pnlPercent: 2.5, pnlInCurrency: 1500, emotion: 'confident', notes: 'Bonne entrée sur support', strategyRespected: true, rulesViolated: [], openDate: null as any, closeDate: null as any, stopLoss: 58000, takeProfit: 64000, screenshotURL: null },
  { id: '2', userId: 'mock', symbol: 'EUR/USD', market: 'forex', direction: 'SHORT', entryPrice: 1.085, exitPrice: 1.080, quantity: 10000, leverage: 10, status: 'closed', pnl: 500, pnlPercent: 0.46, pnlInCurrency: 500, emotion: 'calm', notes: '', strategyRespected: true, rulesViolated: [], openDate: null as any, closeDate: null as any, stopLoss: null, takeProfit: null, screenshotURL: null },
  { id: '3', userId: 'mock', symbol: 'AAPL', market: 'stock', direction: 'LONG', entryPrice: 180, exitPrice: null, quantity: 50, leverage: 1, status: 'open', pnl: null, pnlPercent: null, pnlInCurrency: null, emotion: 'neutral', notes: '', strategyRespected: false, rulesViolated: [], openDate: null as any, closeDate: null, stopLoss: 175, takeProfit: 190, screenshotURL: null },
  { id: '4', userId: 'mock', symbol: 'ETH/USDT', market: 'crypto', direction: 'LONG', entryPrice: 3200, exitPrice: 3050, quantity: 0.5, leverage: 3, status: 'closed', pnl: -225, pnlPercent: -1.4, pnlInCurrency: -225, emotion: 'fomo', notes: 'Entrée trop hâtive', strategyRespected: false, rulesViolated: ['no-fomo'], openDate: null as any, closeDate: null as any, stopLoss: null, takeProfit: null, screenshotURL: null },
];

type Filter = 'tous' | 'ouverts' | 'fermes' | 'crypto' | 'forex' | 'stocks';
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'tous', label: 'Tous' },
  { key: 'ouverts', label: 'Ouverts' },
  { key: 'fermes', label: 'Fermés' },
  { key: 'crypto', label: 'Crypto' },
  { key: 'forex', label: 'Forex' },
  { key: 'stocks', label: 'Actions' },
];

export default function JournalScreen() {
  const [isLoading] = useState(false);
  const [filter, setFilter] = useState<Filter>('tous');

  const filtered = MOCK_TRADES.filter(t => {
    if (filter === 'ouverts') return t.status === 'open';
    if (filter === 'fermes')  return t.status === 'closed';
    if (filter === 'crypto')  return t.market === 'crypto';
    if (filter === 'forex')   return t.market === 'forex';
    if (filter === 'stocks')  return t.market === 'stock';
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mon Journal</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{MOCK_TRADES.length} trades</Text>
        </View>
      </View>

      {/* Filtres */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll} contentContainerStyle={styles.filtersContent}>
        {FILTERS.map(f => (
          <Pressable
            key={f.key}
            style={[styles.filterBtn, filter === f.key && styles.filterBtnActive]}
            onPress={() => setFilter(f.key)}
          >
            <Text style={[styles.filterText, filter === f.key && styles.filterTextActive]}>
              {f.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Liste */}
      {isLoading ? (
        <View style={{ padding: Spacing.md }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonCard key={i} height={80} style={{ marginBottom: Spacing.sm }} />
          ))}
        </View>
      ) : filtered.length === 0 ? (
        <EmptyState emoji="📒" title="Aucun trade" subtitle="Commence par logger ton premier trade" />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={t => t.id}
          renderItem={({ item }) => <TradeCard trade={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews
          maxToRenderPerBatch={10}
          windowSize={5}
        />
      )}

      {/* FAB */}
      <Pressable
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.85, transform: [{ scale: 0.96 }] }]}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: Colors.bgPrimary },
  header:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.md, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  title:           { fontFamily: Font.bold, fontSize: 24, color: Colors.textPrimary },
  countBadge:      { backgroundColor: Colors.bgCard, borderRadius: Radius.full, paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1, borderColor: Colors.border },
  countText:       { fontFamily: Font.medium, fontSize: 12, color: Colors.textSecondary },
  filtersScroll:   { maxHeight: 48 },
  filtersContent:  { paddingHorizontal: Spacing.md, gap: Spacing.sm, alignItems: 'center' },
  filterBtn:       { paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  filterBtnActive: { backgroundColor: Colors.greenDim, borderColor: Colors.green },
  filterText:      { fontFamily: Font.medium, fontSize: 13, color: Colors.textSecondary },
  filterTextActive:{ color: Colors.green },
  list:            { padding: Spacing.md, paddingBottom: 100 },
  fab:             { position: 'absolute', bottom: 24, right: 24, width: 60, height: 60, borderRadius: Radius.full, backgroundColor: Colors.green, alignItems: 'center', justifyContent: 'center', ...Shadow.modal },
  fabText:         { fontFamily: Font.bold, fontSize: 28, color: Colors.bgPrimary, lineHeight: 32 },
});
