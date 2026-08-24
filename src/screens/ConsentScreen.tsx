import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing, typography } from '../theme';

const heroImage = require('../assets/consent-hero-v1.jpg');
const aragonLogo = require('../assets/aragon-flame-v2.png');

const REVIEWS = [
  {
    title: 'Easy to use',
    body: 'The service gives me photos that look polished and professional without complicated editing.',
    author: 'Michael',
  },
  {
    title: 'Natural results',
    body: "The pictures are really natural looking. I don't look redone or like a stranger—just a polished version of myself.",
    author: 'Julie',
  },
  {
    title: 'Maintains my look',
    body: 'It creates different backgrounds and outfits while keeping every photo recognizably me.',
    author: 'Vigi',
  },
] as const;

const CONSENT_IDS = [0, 1, 2] as const;

const ConsentCopy: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    return (
      <Text style={styles.consentText}>
        I confirm that I am of legal majority age and 18+ years old.
      </Text>
    );
  }

  if (index === 1) {
    return (
      <Text style={styles.consentText}>
        I have read, understood, and agree to the{' '}
        <Text style={styles.link}>Terms of Service and Privacy Policy</Text>. I
        will use generated content in accordance with Aragon&apos;s{' '}
        <Text style={styles.link}>Acceptable Use Policy</Text>.
      </Text>
    );
  }

  return (
    <Text style={styles.consentText}>
      By checking this box, I consent to Aragon processing and retaining my
      photos to generate AI content, as described in{' '}
      <Text style={styles.link}>Section 1</Text> and{' '}
      <Text style={styles.link}>Section 4</Text> of the Privacy Policy.
    </Text>
  );
};

interface ConsentScreenProps {
  onContinue: () => void;
}

const ConsentScreen: React.FC<ConsentScreenProps> = ({ onContinue }) => {
  const [accepted, setAccepted] = useState([false, false, false]);
  const allAccepted = accepted.every(Boolean);

  const toggleConsent = (index: number): void => {
    setAccepted(current =>
      current.map((value, itemIndex) => (itemIndex === index ? !value : value)),
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Image
            accessibilityIgnoresInvertColors
            accessibilityLabel="AI portraits created with Aragon"
            source={heroImage}
            resizeMode="cover"
            style={styles.heroImage}
          />
          <View style={styles.heroShade} />
          <Image
            accessibilityIgnoresInvertColors
            accessibilityLabel="Aragon"
            source={aragonLogo}
            style={styles.logo}
          />
          <Text accessibilityRole="header" style={styles.title}>
            The World&apos;s Most Popular{`\n`}AI Photo Platform.
          </Text>
        </View>

        <ScrollView
          horizontal
          contentContainerStyle={styles.reviewRow}
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          snapToInterval={276}
        >
          {REVIEWS.map(review => (
            <View key={review.author} style={styles.reviewCard}>
              <Text style={styles.reviewTitle}>{review.title}</Text>
              <Text numberOfLines={4} style={styles.reviewBody}>
                {review.body}
              </Text>
              <View style={styles.reviewFooter}>
                <Text style={styles.reviewAuthor}>{review.author}</Text>
                <Text style={styles.googleMark}>G</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.consentList}>
          {CONSENT_IDS.map(index => (
            <Pressable
              key={index}
              accessibilityLabel={`Consent ${index + 1}`}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: accepted[index] }}
              hitSlop={4}
              onPress={() => toggleConsent(index)}
              style={styles.consentRow}
            >
              <View
                style={[styles.checkbox, accepted[index] && styles.checkedBox]}
              >
                {accepted[index] ? (
                  <Text style={styles.checkmark}>✓</Text>
                ) : null}
              </View>
              <View style={styles.consentCopy}>
                <ConsentCopy index={index} />
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          label="Continue"
          disabled={!allAccepted}
          onPress={onContinue}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#050505',
  },
  content: {
    paddingBottom: 14,
  },
  hero: {
    height: 302,
    overflow: 'hidden',
  },
  heroImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  heroShade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },
  logo: {
    position: 'absolute',
    top: 18,
    left: spacing.screen,
    width: 40,
    height: 40,
  },
  title: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: 22,
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 25,
    fontWeight: '800',
    lineHeight: 31,
    letterSpacing: -0.4,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  reviewRow: {
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 10,
  },
  reviewCard: {
    width: 262,
    height: 158,
    marginRight: 14,
    borderRadius: 15,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#414141',
    padding: 14,
    backgroundColor: '#202020',
  },
  reviewTitle: {
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 15,
    fontWeight: '800',
  },
  reviewBody: {
    marginTop: 8,
    color: '#C6C6C6',
    fontFamily: typography.fontFamily,
    fontSize: 13,
    lineHeight: 18,
  },
  reviewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
  },
  reviewAuthor: {
    color: '#DADADA',
    fontFamily: typography.fontFamily,
    fontSize: 13,
    fontWeight: '700',
  },
  googleMark: {
    color: '#4285F4',
    fontFamily: typography.fontFamily,
    fontSize: 21,
    fontWeight: '900',
  },
  consentList: {
    paddingHorizontal: spacing.screen,
    paddingTop: 4,
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 13,
  },
  checkbox: {
    width: 24,
    height: 24,
    marginTop: 1,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#949494',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedBox: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  checkmark: {
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 16,
    fontWeight: '900',
  },
  consentCopy: {
    flex: 1,
    paddingLeft: 14,
  },
  consentText: {
    color: '#D5D5D5',
    fontFamily: typography.fontFamily,
    fontSize: 12,
    lineHeight: 17,
  },
  link: {
    color: colors.surface,
    textDecorationLine: 'underline',
  },
  footer: {
    paddingHorizontal: spacing.screen,
    paddingTop: 10,
    paddingBottom: spacing.footerBottom,
    backgroundColor: '#050505',
  },
});

export default ConsentScreen;
