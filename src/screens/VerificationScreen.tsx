import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, typography } from '../theme';
import { sanitizeVerificationCode } from '../utils/validation';

const CODE_LENGTH = 6;
const CODE_BOXES = Array.from({ length: CODE_LENGTH }, (_, index) => index);

interface VerificationScreenProps {
  email: string;
  onBack: () => void;
  onVerified: () => void;
}

const VerificationScreen: React.FC<VerificationScreenProps> = ({
  email,
  onBack,
  onVerified,
}) => {
  const [code, setCode] = useState('');
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.screen}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          accessibilityLabel="Back"
          accessibilityRole="button"
          hitSlop={12}
          onPress={onBack}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
        </Pressable>

        <Text accessibilityRole="header" style={styles.title}>
          Sign in to Aragon.ai
        </Text>
        <Text style={styles.subtitle}>
          Create stunningly realistic AI photos in minutes with our cutting-edge
          AI tools.
        </Text>

        <Text style={styles.inputLabel}>Email</Text>
        <View style={styles.emailField}>
          <Text numberOfLines={1} style={styles.emailValue}>
            {email}
          </Text>
        </View>

        <Text style={styles.codeLabel}>Verification code</Text>
        <Pressable
          accessibilityLabel="Verification code"
          accessibilityRole="button"
          onPress={() => inputRef.current?.focus()}
          style={styles.codeRow}
        >
          {CODE_BOXES.map(index => (
            <View
              key={index}
              style={[
                styles.codeBox,
                index === code.length && styles.codeBoxActive,
              ]}
            >
              <Text style={styles.codeDigit}>{code[index] ?? ''}</Text>
            </View>
          ))}
          <TextInput
            accessibilityElementsHidden
            autoFocus
            caretHidden
            keyboardType="number-pad"
            maxLength={CODE_LENGTH}
            onChangeText={value => setCode(sanitizeVerificationCode(value))}
            ref={inputRef}
            style={styles.hiddenInput}
            value={code}
          />
        </Pressable>

        <View style={styles.linkRow}>
          <Pressable accessibilityRole="button" onPress={() => setCode('')}>
            <Text style={styles.resendLink}>Resend code</Text>
          </Pressable>
          <Text style={styles.passwordLink}>Use password instead</Text>
        </View>

        <View style={styles.verifyButton}>
          <PrimaryButton
            label="Verify"
            onPress={onVerified}
            disabled={code.length !== CODE_LENGTH}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.screen,
    paddingTop: 22,
    paddingBottom: spacing.footerBottom,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F8F8',
  },
  backIcon: {
    marginTop: -4,
    color: colors.text,
    fontFamily: typography.fontFamily,
    fontSize: 36,
    fontWeight: '300',
  },
  title: {
    marginTop: 28,
    color: colors.text,
    fontFamily: typography.fontFamily,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  subtitle: {
    maxWidth: 350,
    marginTop: 10,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 16,
    lineHeight: 23,
  },
  inputLabel: {
    marginTop: 20,
    marginBottom: 8,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 15,
    fontWeight: '600',
  },
  emailField: {
    height: 52,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: colors.border,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  emailValue: {
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 15,
  },
  codeLabel: {
    marginTop: 18,
    marginBottom: 8,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 15,
    fontWeight: '600',
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  codeBox: {
    width: 52,
    height: 58,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeBoxActive: {
    borderColor: colors.borderSelected,
  },
  codeDigit: {
    color: colors.text,
    fontFamily: typography.fontFamily,
    fontSize: 20,
    fontWeight: '700',
  },
  hiddenInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
    color: 'transparent',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 11,
    paddingHorizontal: 8,
  },
  resendLink: {
    color: colors.primary,
    fontFamily: typography.fontFamily,
    fontSize: 14,
    fontWeight: '600',
  },
  passwordLink: {
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  verifyButton: {
    marginTop: 18,
  },
});

export default VerificationScreen;
