import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../theme';

interface BulletRowProps {
  label: string;
  tint: string;
  glyph?: string;
}

const BulletRow: React.FC<BulletRowProps> = ({ label, tint, glyph = '✓' }) => (
  <View style={styles.row}>
    <View style={[styles.dot, { backgroundColor: tint }]}>
      <Text style={styles.glyph}>{glyph}</Text>
    </View>
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.surface,
    fontFamily: typography.fontFamily,
  },
  label: {
    marginLeft: 12,
    fontSize: 15,
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
});

export default BulletRow;
