import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors, Font, Radius, Spacing } from '../utils/theme';
import { MarketData } from '../types';

interface MarketRowProps {
  market: MarketData;
  onPress?: () => void;
}

export function MarketRow({ market, onPress }: MarketRowProps) {
  const isPositive = market.changePercent >= 0;
  const changeColor = isPositive ? Colors.green : Colors.red;
  const sign = isPositive ? '+' : '';

  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: Colors.bgCardPress }]}
      onPress={onPress}
      hitSlop={{ top: 4, bottom: 4 }}
    >
      {/* Icône / Symbole */}
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>
          {market.symbol.slice(0, 2).toUpperCase()}
        </Text>
      </View>

      {/* Nom + symbole */}
      <View style={styles.nameContainer}>
        <Text style={styles.symbol}>{market.symbol}</Text>
        <Text style={styles.name}>{market.name}</Text>
      </View>

      {/* Prix + variation */}
      <View style={styles.priceContainer}>
        <Text style={styles.price}>{formatPrice(market.lastPrice)}</Text>
        <View style={[styles.changeBadge, { backgroundColor: isPositive ? Colors.greenDim : Colors.redDim }]}>
          <Text style={[styles.change, { color: changeColor }]}>
            {sign}{market.changePercent.toFixed(2)}%
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

function formatPrice(price: number): string {
  if (price >= 1000) return price.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  if (price >= 1)    return price.toFixed(4);
  return price.toFixed(6);
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    minHeight: 56,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  iconText: {
    fontFamily: Font.bold,
    fontSize: 12,
    color: Colors.green,
  },
  nameContainer: {
    flex: 1,
  },
  symbol: {
    fontFamily: Font.bold,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  name: {
    fontFamily: Font.regular,
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  priceContainer: {
    alignItems: 'flex-end',
    gap: 4,
  },
  price: {
    fontFamily: Font.bold,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  changeBadge: {
    borderRadius: Radius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  change: {
    fontFamily: Font.bold,
    fontSize: 12,
  },
});
