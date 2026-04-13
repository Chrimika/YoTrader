import { View, Text, StyleSheet } from 'react-native';
import { Colors, Font, Radius } from '../utils/theme';

interface PnLBadgeProps {
  value: number;
  showPercent?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function PnLBadge({ value, showPercent = false, size = 'md' }: PnLBadgeProps) {
  const isPositive = value >= 0;
  const color = isPositive ? Colors.green : Colors.red;
  const bg    = isPositive ? Colors.greenDim : Colors.redDim;
  const sign  = isPositive ? '+' : '';

  const fontSize = size === 'sm' ? 11 : size === 'lg' ? 18 : 13;
  const px       = size === 'sm' ? 8  : size === 'lg' ? 14 : 10;
  const py       = size === 'sm' ? 3  : size === 'lg' ? 7  : 4;

  return (
    <View style={[styles.badge, { backgroundColor: bg, paddingHorizontal: px, paddingVertical: py }]}>
      <Text style={[styles.text, { color, fontSize }]}>
        {sign}{showPercent ? `${value.toFixed(2)}%` : value.toFixed(2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: Font.bold,
  },
});
