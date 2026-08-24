import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../theme';
import type { ButtonVariant } from '../types';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
  icon?: string;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onPress,
  disabled = false,
  variant = 'primary',
  icon,
}) => (
  <Pressable
    accessibilityLabel={label}
    accessibilityRole="button"
    accessibilityState={{ disabled }}
    disabled={disabled}
    onPress={onPress}
    style={({ pressed }) => [
      styles.base,
      variant === 'primary' && styles.primary,
      variant === 'outline' && styles.outline,
      variant === 'text' && styles.textButton,
      variant === 'primary' && pressed && styles.primaryPressed,
      variant === 'outline' && pressed && styles.outlinePressed,
      variant === 'text' && pressed && styles.textPressed,
      disabled && styles.disabled,
    ]}
  >
    <View style={styles.content}>
      {icon ? (
        <Text
          style={[
            styles.icon,
            variant === 'primary' ? styles.labelPrimary : styles.labelDark,
            disabled && styles.labelDisabled,
          ]}
        >
          {icon}
        </Text>
      ) : null}
      <Text
        style={[
          styles.label,
          variant === 'primary' ? styles.labelPrimary : styles.labelDark,
          variant === 'text' && styles.labelText,
          disabled && styles.labelDisabled,
        ]}
      >
        {label}
      </Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  primary: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  primaryPressed: {
    backgroundColor: colors.primaryPressed,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  outlinePressed: {
    backgroundColor: colors.peach,
    borderColor: colors.borderSelected,
  },
  textButton: {
    height: 46,
    backgroundColor: 'transparent',
  },
  textPressed: {
    opacity: 0.6,
  },
  disabled: {
    backgroundColor: colors.progressInactive,
    borderColor: colors.progressInactive,
    shadowOpacity: 0,
    elevation: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 17,
    fontWeight: '700',
    marginRight: 10,
    fontFamily: typography.fontFamily,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: typography.fontFamily,
    letterSpacing: -0.2,
  },
  labelPrimary: {
    color: colors.surface,
  },
  labelDark: {
    color: colors.text,
  },
  labelText: {
    color: colors.primary,
  },
  labelDisabled: {
    color: colors.textMuted,
  },
});

export default PrimaryButton;
