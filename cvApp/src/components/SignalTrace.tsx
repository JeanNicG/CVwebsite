import { StyleSheet, View } from 'react-native';
import { useThemedStyles } from '../ThemeProvider';
import { borderWidth, type Palette } from '../theme';

const CELL_WIDTH = 10;
const CELL_HEIGHT = 14;

// 8N1 UART frame, idle high: start bit (0), 8 data bits LSB first, stop bit (1).
const uartByte = (char: string) => {
  const bits = Array.from({ length: 8 }, (_, i) => (char.charCodeAt(0) >> i) & 1);
  return [0, ...bits, 1];
};

const BITS = [1, ...uartByte('J'), ...uartByte('N'), 1];

// Decorative: the initials "JN" as they would appear on a serial line.
export const SignalTrace = () => {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.trace} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      {BITS.map((bit, index) => (
        <View key={index} style={[styles.cell, bit ? styles.high : styles.low, index > 0 && bit !== BITS[index - 1] && styles.edge]} />
      ))}
    </View>
  );
};

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    trace: { flexDirection: 'row' },
    cell: { width: CELL_WIDTH, height: CELL_HEIGHT, borderColor: colors.accent },
    high: { borderTopWidth: borderWidth.thick },
    low: { borderBottomWidth: borderWidth.thick },
    edge: { borderLeftWidth: borderWidth.thick },
  });
