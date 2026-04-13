import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors, Font, Radius, Shadow, Spacing } from '../utils/theme';
import { Trade } from '../types';
import { PnLBadge } from './PnLBadge';

interface TradeCardProps {
  trade: Trade;
  onPress?: () => void;
}

export function TradeCard({ trade, onPress }: TradeCardProps) {
  const isLong = trade.direction === 'LONG';
  const directionColor = isLong ? Colors.green : Colors.red;
  const isOpen = trade.status === 'open';

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { backgroundColor: Colors.bgCardPress }]}
      onPress={onPress}
      hitSlop={{ top: 4, bottom: 4 }}
    >
      {/* Ligne du haut */}
      <View style={styles.row}>
        <View style={styles.left}>
          <View style={[styles.directionBadge, { backgroundColor: isLong ? Colors.greenDim : Colors.redDim }]}>
            <Text style={[styles.direction, { color: directionColor }]}>
              {trade.direction}
            </Text>
          </View>
          <Text style={styles.symbol}>{trade.symbol}</Text>
          {trade.leverage > 1 && (
            <View style={styles.leverageBadge}>
              <Text style={styles.leverageText}>{trade.leverage}x</Text>
            </View>
          )}
        </View>
        {trade.pnl !== null ? (
          <PnLBadge value={trade.pnl} />
        ) : (
          <View style={styles.openBadge}>
            <Text style={styles.openText}>OUVERT</Text>
          </View>
        )}
      </View>

      {/* Ligne du bas */}
      <View style={[styles.row, { marginTop: Spacing.sm }]}>
        <Text style={styles.meta}>
          Entrée : <Text style={styles.price}>{trade.entryPrice.toFixed(4)}</Text>
        </Text>
        {trade.exitPrice && (
          <Text style={styles.meta}>
            Sortie : <Text style={styles.price}>{trade.exitPrice.toFixed(4)}</Text>
          </Text>
        )}
        {trade.emotion && (
          <Text style={styles.emotion}>
            {emotionEmoji[trade.emotion]}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const emotionEmoji: Record<string, string> = {
  calm:      '😌',
  fomo:      '😰',
  fear:      '😨',
  confident: '💪',
  neutral:   '😐',
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.sm,
    ...Shadow.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  directionBadge: {
    borderRadius: Radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  direction: {
    fontFamily: Font.bold,
    fontSize: 11,
  },
  symbol: {
    fontFamily: Font.bold,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  leverageBadge: {
    backgroundColor: Colors.goldDim,
    borderRadius: Radius.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  leverageText: {
    fontFamily: Font.bold,
    fontSize: 11,
    color: Colors.gold,
  },
  openBadge: {
    backgroundColor: Colors.goldDim,
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  openText: {
    fontFamily: Font.bold,
    fontSize: 11,
    color: Colors.gold,
  },
  meta: {
    fontFamily: Font.regular,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  price: {
    fontFamily: Font.bold,
    color: Colors.textPrimary,
  },
  emotion: {
    fontSize: 16,
  },
});
