import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../theme';

interface AuthProviderButtonProps {
  label: string;
  icon: string;
  onPress: () => void;
  iconColor?: string;
  iconBackground?: string;
  outlined?: boolean;
}

/** Consistent, accessible provider action used by the authentication gate. */
const AuthProviderButton: React.FC<AuthProviderButtonProps> = ({
  label,
  icon,
  onPress,
  iconColor = colors.text,
  iconBackground = 'transparent',
  outlined = false,
}) => (
  <Pressable
    accessibilityLabel={label}
    accessibilityRole="button"
    onPress={onPress}
    style={({ pressed }) => [
      styles.button,
      outlined && styles.outlined,
      pressed && styles.pressed,
    ]}
  >
    <Text style={styles.label}>{label}</Text>
    <View style={[styles.icon, { backgroundColor: iconBackground }]}>
      <Text style={[styles.iconLabel, { color: iconColor }]}>{icon}</Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    backgroundColor: colors.surface,
    shadowColor: '#000000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  outlined: {
    borderWidth: 1,
    borderColor: colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
  label: {
    color: colors.text,
    fontFamily: typography.fontFamily,
    fontSize: 16,
    fontWeight: '700',
  },
  icon: {
    position: 'absolute',
    right: 18,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLabel: {
    fontFamily: typography.fontFamily,
    fontSize: 18,
    fontWeight: '800',
  },
});

export default AuthProviderButton;
