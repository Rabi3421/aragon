import React from 'react';
import {
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AuthProviderButton from '../components/AuthProviderButton';
import { colors, spacing, typography } from '../theme';

interface SignupScreenProps {
  onGoogle: () => void;
  onFacebook: () => void;
  onApple: () => void;
  onEmail: () => void;
}

const appleIcon = Platform.OS === 'ios' ? '' : 'A';
const authBackground = require('../assets/auth-fantasy-v2.jpg');
const aragonLogo = require('../assets/aragon-flame-v2.png');

const SignupScreen: React.FC<SignupScreenProps> = ({
  onGoogle,
  onFacebook,
  onApple,
  onEmail,
}) => (
  <View style={styles.screen}>
    <StatusBar barStyle="light-content" />
    <Image
      accessibilityIgnoresInvertColors
      accessibilityLabel="Your generated Aragon preview"
      source={authBackground}
      resizeMode="cover"
      style={styles.backgroundImage}
    />
    <View pointerEvents="none" style={styles.overlay} />

    <View style={styles.topBar}>
      <Image
        accessibilityIgnoresInvertColors
        accessibilityLabel="Aragon"
        accessibilityRole="image"
        source={aragonLogo}
        style={styles.brandMark}
      />
    </View>

    <ScrollView
      bounces={false}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.authPanel}>
        <Text accessibilityRole="header" style={styles.title}>
          Sign in to continue
        </Text>

        <View style={styles.actions}>
          <AuthProviderButton
            label="Continue with Google"
            icon="G"
            iconColor="#4285F4"
            onPress={onGoogle}
          />
          <View style={styles.actionGap}>
            <AuthProviderButton
              label="Continue with Facebook"
              icon="f"
              iconColor={colors.surface}
              iconBackground="#1877F2"
              onPress={onFacebook}
            />
          </View>
          <View style={styles.actionGap}>
            <AuthProviderButton
              label="Continue with Apple"
              icon={appleIcon}
              onPress={onApple}
            />
          </View>
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.orLabel}>OR</Text>
          <View style={styles.divider} />
        </View>

        <AuthProviderButton
          label="Continue with Email"
          icon="✉︎"
          iconColor={colors.primary}
          onPress={onEmail}
        />

        <Text style={styles.terms}>
          By continuing, you agree to our{' '}
          <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
          <Text style={styles.termsLink}>Privacy Policy</Text>.
        </Text>
      </View>
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#111111',
  },
  backgroundImage: {
    position: 'absolute',
    top: -80,
    left: 0,
    right: 0,
    bottom: -60,
    width: '100%',
    height: undefined,
  },
  overlay: {
    position: 'absolute',
    top: -80,
    left: 0,
    right: 0,
    bottom: -60,
    backgroundColor: 'rgba(0, 0, 0, 0.47)',
  },
  topBar: {
    position: 'absolute',
    top: 16,
    left: spacing.screen,
    zIndex: 2,
  },
  brandMark: {
    width: 38,
    height: 38,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingTop: 100,
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.footerBottom,
  },
  authPanel: {
    width: '100%',
  },
  title: {
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  actions: {
    marginTop: 20,
  },
  actionGap: {
    marginTop: 10,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14,
    paddingHorizontal: 8,
  },
  divider: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255, 255, 255, 0.46)',
  },
  orLabel: {
    marginHorizontal: 12,
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 12,
    fontWeight: '800',
  },
  terms: {
    alignSelf: 'center',
    maxWidth: 340,
    marginTop: 18,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: typography.fontFamily,
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
  },
  termsLink: {
    color: colors.surface,
    textDecorationLine: 'underline',
  },
});

export default SignupScreen;
