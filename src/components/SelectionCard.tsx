import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../theme';

interface SelectionCardProps {
  icon: string;
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}

const SelectionCard: React.FC<SelectionCardProps> = ({
  icon,
  title,
  description,
  selected,
  onPress,
}) => (
  <Pressable
    accessibilityRole="radio"
    accessibilityState={{ selected }}
    onPress={onPress}
    style={({ pressed }) => [
      styles.card,
      selected && styles.cardSelected,
      pressed && !selected && styles.cardPressed,
    ]}
  >
    <View style={[styles.iconBubble, selected && styles.iconBubbleSelected]}>
      <Text style={styles.icon}>{icon}</Text>
    </View>
    <View style={styles.copy}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
    <View style={[styles.radio, selected && styles.radioSelected]}>
      {selected ? <Text style={styles.check}>✓</Text> : null}
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  cardSelected: {
    borderColor: colors.borderSelected,
    backgroundColor: colors.peach,
  },
  cardPressed: {
    backgroundColor: colors.peach,
  },
  iconBubble: {
    width: 46,
    height: 46,
    borderRadius: 999,
    backgroundColor: colors.peach,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBubbleSelected: {
    backgroundColor: colors.surface,
  },
  icon: {
    fontSize: 20,
    fontFamily: typography.fontFamily,
  },
  copy: {
    flex: 1,
    marginLeft: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  description: {
    marginTop: 3,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  check: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: typography.fontFamily,
  },
});

export default SelectionCard;
