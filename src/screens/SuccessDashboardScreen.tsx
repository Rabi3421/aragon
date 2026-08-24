import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { BACKGROUNDS, PORTRAITS } from '../data/content';
import { colors, spacing, typography } from '../theme';
import type { TabId } from '../types';

const aragonLogo = require('../assets/aragon-flame-v2.png');
const malePortrait = require('../assets/backgrounds/male-base.jpg');
const maleCity = require('../assets/backgrounds/male-city.jpg');

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '⌂' },
  { id: 'photos', label: 'AI Photos', icon: '▣' },
  { id: 'editor', label: 'AI Editor', icon: '⌁' },
  { id: 'generations', label: 'Generations', icon: '▧' },
];

const PROFESSIONAL_IMAGES: ImageSourcePropType[] = [
  PORTRAITS.professional,
  malePortrait,
  PORTRAITS.creator,
];

const DATING_IMAGES: ImageSourcePropType[] = [
  maleCity,
  PORTRAITS.selfie,
  PORTRAITS.casual,
];

const BACKGROUND_IMAGES: ImageSourcePropType[] = [
  BACKGROUNDS[0].image,
  BACKGROUNDS[2].image,
  BACKGROUNDS[4].image,
];

interface PhotoCategoryProps {
  title: string;
  images: ImageSourcePropType[];
}

const PhotoCategory: React.FC<PhotoCategoryProps> = ({ title, images }) => (
  <View style={styles.category}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.photoRow}>
      {images.map((source, index) => (
        <Image
          key={`${title}-${index}`}
          accessibilityIgnoresInvertColors
          accessibilityLabel={`${title} example ${index + 1}`}
          source={source}
          resizeMode="cover"
          style={styles.categoryPhoto}
        />
      ))}
    </View>
  </View>
);

interface SuccessDashboardScreenProps {
  email: string;
}

const SuccessDashboardScreen: React.FC<SuccessDashboardScreenProps> = ({
  email,
}) => {
  const [tab, setTab] = useState<TabId>('dashboard');
  const initial = email.trim().charAt(0).toUpperCase() || 'A';

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <Image
            accessibilityIgnoresInvertColors
            accessibilityLabel="Aragon"
            source={aragonLogo}
            style={styles.logo}
          />
          <View style={styles.trophyPill}>
            <Text style={styles.trophyText}>🏆 1</Text>
          </View>
          <View style={styles.topBarSpacer} />
          <View style={styles.upgradePill}>
            <Text style={styles.upgradeText}>🪙 0 · Upgrade</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
        </View>

        <Text accessibilityRole="header" style={styles.title}>
          Dashboard
        </Text>
        <Text numberOfLines={1} style={styles.welcomeText}>
          Welcome back, {email || 'creator@aragon.ai'}.
        </Text>

        <ImageBackground
          accessibilityIgnoresInvertColors
          imageStyle={styles.heroImage}
          source={PORTRAITS.creator}
          resizeMode="cover"
          style={styles.hero}
        >
          <View style={styles.heroOverlay} />
          <Text style={styles.heroEyebrow}>TRY 100+ PACKS NOW</Text>
          <View style={styles.heroCopy}>
            <Text style={styles.heroTitle}>AI Photo</Text>
            <Text style={styles.heroAccent}>GENERATOR</Text>
          </View>
        </ImageBackground>

        <View style={styles.dots}>
          <View style={styles.activeDot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        <PhotoCategory
          title="Professional Headshots"
          images={PROFESSIONAL_IMAGES}
        />
        <PhotoCategory title="Dating Photos" images={DATING_IMAGES} />
        <PhotoCategory title="Background Enhancer" images={BACKGROUND_IMAGES} />
      </ScrollView>

      <View accessibilityRole="tablist" style={styles.tabBar}>
        {TABS.map(item => {
          const active = tab === item.id;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => setTab(item.id)}
              style={styles.tabItem}
            >
              <Text style={[styles.tabIcon, active && styles.tabActive]}>
                {item.icon}
              </Text>
              <Text style={[styles.tabLabel, active && styles.tabActive]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  body: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 26,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 38,
    height: 38,
  },
  trophyPill: {
    marginLeft: 8,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 9,
    backgroundColor: '#F7F7F7',
  },
  trophyText: {
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
  },
  topBarSpacer: {
    flex: 1,
  },
  upgradePill: {
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 10,
    backgroundColor: colors.peach,
  },
  upgradeText: {
    color: colors.primary,
    fontFamily: typography.fontFamily,
    fontSize: 12,
    fontWeight: '700',
  },
  avatar: {
    width: 36,
    height: 36,
    marginLeft: 8,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#B71C2B',
  },
  avatarText: {
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 15,
    fontWeight: '800',
  },
  title: {
    marginTop: 14,
    color: colors.text,
    fontFamily: typography.fontFamily,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  welcomeText: {
    marginTop: 2,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
    fontSize: 15,
  },
  hero: {
    height: 176,
    marginTop: 14,
    overflow: 'hidden',
    borderRadius: 16,
    padding: 16,
  },
  heroImage: {
    borderRadius: 16,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  heroEyebrow: {
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  heroCopy: {
    marginTop: 'auto',
  },
  heroTitle: {
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 24,
    fontWeight: '800',
  },
  heroAccent: {
    color: colors.primary,
    fontFamily: typography.fontFamily,
    fontSize: 27,
    fontWeight: '900',
    lineHeight: 30,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 26,
  },
  activeDot: {
    width: 20,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  dot: {
    width: 6,
    height: 6,
    marginLeft: 5,
    borderRadius: 3,
    backgroundColor: colors.border,
  },
  category: {
    marginTop: 6,
  },
  sectionTitle: {
    marginBottom: 8,
    color: colors.text,
    fontFamily: typography.fontFamily,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  photoRow: {
    flexDirection: 'row',
    gap: 7,
  },
  categoryPhoto: {
    flex: 1,
    height: 158,
    borderRadius: 10,
    backgroundColor: colors.progressInactive,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    paddingTop: 8,
    paddingBottom: spacing.footerBottom,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  tabIcon: {
    color: colors.textMuted,
    fontFamily: typography.fontFamily,
    fontSize: 21,
    fontWeight: '700',
  },
  tabLabel: {
    marginTop: 2,
    color: colors.textMuted,
    fontFamily: typography.fontFamily,
    fontSize: 10,
    fontWeight: '700',
  },
  tabActive: {
    color: colors.primary,
  },
});

export default SuccessDashboardScreen;
