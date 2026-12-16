import { StyleSheet, View } from 'react-native';
import { useThemedStyles } from '../ThemeProvider';
import { borderWidth, type Palette } from '../theme';

const CELL_WIDTH = 10;
const CELL_HEIGHT = 14;

const IDLE = 1;
const START_BIT = 0;
const STOP_BIT = 1;
const DATA_BITS = 8;

// 8N1 UART frame: data bits LSB first.
const uartByte = (char: string) => {
  const dataBits = Array.from({ length: DATA_BITS }, (_, bitIndex) => (char.charCodeAt(0) >> bitIndex) & 1);
  return [START_BIT, ...dataBits, STOP_BIT];
};

const BITS = [IDLE, ...uartByte('J'), ...uartByte('N'), IDLE];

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
