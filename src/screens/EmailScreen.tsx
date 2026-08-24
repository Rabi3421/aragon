import React from 'react';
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
import AuthProviderButton from '../components/AuthProviderButton';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, typography } from '../theme';

interface EmailScreenProps {
  email: string;
  onChangeEmail: (value: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

const appleIcon = Platform.OS === 'ios' ? '' : 'A';

const EmailScreen: React.FC<EmailScreenProps> = ({
  email,
  onChangeEmail,
  onBack,
  onContinue,
}) => (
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
        What’s your email?
      </Text>
      <Text style={styles.subtitle}>
        We will send you a 6-digit code to verify your email address.
      </Text>

      <Text style={styles.inputLabel}>Email</Text>
      <TextInput
        accessibilityLabel="Email address"
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        keyboardType="email-address"
        onChangeText={onChangeEmail}
        onSubmitEditing={email.trim() ? onContinue : undefined}
        placeholder="Email"
        placeholderTextColor="#B9B9B9"
        returnKeyType="send"
        style={styles.input}
        textContentType="emailAddress"
        value={email}
      />

      <View style={styles.sendButton}>
        <PrimaryButton
          label="Send"
          onPress={onContinue}
          disabled={!email.trim()}
        />
      </View>

      <View style={styles.providerSpacer} />
      <AuthProviderButton
        label="Continue with Google"
        icon="G"
        iconColor="#4285F4"
        outlined
        onPress={() => undefined}
      />
      <View style={styles.providerGap}>
        <AuthProviderButton
          label="Continue with Facebook"
          icon="f"
          iconColor={colors.surface}
          iconBackground="#1877F2"
          outlined
          onPress={() => undefined}
        />
      </View>
      <View style={styles.providerGap}>
        <AuthProviderButton
          label="Continue with Apple"
          icon={appleIcon}
          outlined
          onPress={() => undefined}
        />
      </View>
    </ScrollView>
  </KeyboardAvoidingView>
);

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
    fontSize: 31,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  subtitle: {
    maxWidth: 330,
    marginTop: 10,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 17,
    lineHeight: 24,
  },
  inputLabel: {
    marginTop: 28,
    marginBottom: 8,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 15,
    fontWeight: '600',
  },
  input: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 15,
    color: colors.text,
    fontFamily: typography.fontFamily,
    fontSize: 16,
  },
  sendButton: {
    marginTop: 20,
  },
  providerSpacer: {
    flex: 1,
    minHeight: 96,
  },
  providerGap: {
    marginTop: 10,
  },
});

export default EmailScreen;
