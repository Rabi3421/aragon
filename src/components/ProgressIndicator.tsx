import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

interface ProgressIndicatorProps {
  step: number;
  total: number;
}

/** Single continuous track that fills as the user moves through the steps. */
const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  step,
  total,
}) => (
  <View
    accessibilityLabel={`Step ${step} of ${total}`}
    accessibilityRole="progressbar"
    accessibilityValue={{ min: 0, max: total, now: step }}
    style={styles.track}
  >
    <View style={[styles.fill, { flex: step }]} />
    <View style={{ flex: Math.max(total - step, 0) }} />
  </View>
);

const styles = StyleSheet.create({
  track: {
    flex: 1,
    flexDirection: 'row',
    height: 6,
    borderRadius: 999,
    marginHorizontal: 16,
    backgroundColor: colors.progressInactive,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
});

export default ProgressIndicator;
