import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';
import ProgressIndicator from './ProgressIndicator';

interface ScreenHeaderProps {
  onBack: () => void;
  step?: number;
  total?: number;
  onSkip?: () => void;
}

const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  onBack,
  step,
  total,
  onSkip,
}) => (
  <View style={styles.header}>
    <Pressable
      accessibilityLabel="Go back"
      accessibilityRole="button"
      hitSlop={12}
      onPress={onBack}
      style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
    >
      <Text style={styles.backIcon}>←</Text>
    </Pressable>

    {step !== undefined && total !== undefined ? (
      <ProgressIndicator step={step} total={total} />
    ) : (
      <View style={styles.spacer} />
    )}

    {onSkip ? (
      <Pressable
        accessibilityLabel="Skip this step"
        accessibilityRole="button"
        hitSlop={12}
        onPress={onSkip}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.skipLabel}>SKIP</Text>
      </Pressable>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.screen,
    paddingTop: 12,
    paddingBottom: 10,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backIcon: {
    marginTop: -2,
    fontSize: 26,
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  skipLabel: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  spacer: {
    flex: 1,
  },
  pressed: {
    opacity: 0.5,
  },
});

export default ScreenHeader;
