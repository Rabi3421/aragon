import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { BACKGROUNDS, PORTRAITS } from '../data/content';
import { layoutStyles as layout } from '../styles/layout';
import { colors, spacing, typography } from '../theme';

interface ToolsScreenProps {
  onBack: () => void;
  onContinue: () => void;
  onSkip: () => void;
}

interface ToolPreview {
  label: string;
  image: ImageSourcePropType;
}

const TOOL_PREVIEWS: ToolPreview[] = [
  { label: 'Pro Headshot', image: PORTRAITS.professional },
  { label: 'Creator Look', image: PORTRAITS.creator },
  { label: 'Background Swap', image: BACKGROUNDS[2].image },
  { label: 'Natural Retouch', image: PORTRAITS.casual },
];

const ToolCard: React.FC<ToolPreview> = ({ label, image }) => (
  <View style={styles.toolCard}>
    <Image
      accessibilityIgnoresInvertColors
      resizeMode="cover"
      source={image}
      style={styles.toolImage}
    />
    <View style={styles.toolLabelScrim}>
      <Text numberOfLines={1} style={styles.toolLabel}>
        {label}
      </Text>
    </View>
  </View>
);

const ToolsScreen: React.FC<ToolsScreenProps> = ({
  onBack,
  onContinue,
  onSkip,
}) => (
  <View style={layout.flex}>
    <ScreenHeader onBack={onBack} step={4} total={6} onSkip={onSkip} />

    <ScrollView
      contentContainerStyle={styles.body}
      showsVerticalScrollIndicator={false}
    >
      <Text accessibilityRole="header" style={layout.titleCentered}>
        Unlock Aragon to access{`\n`}100+ editing tools and filters
      </Text>

      <View
        accessibilityLabel="Preview of Aragon editing tools"
        accessibilityRole="image"
        style={styles.phone}
      >
        <View style={styles.phoneTopBar}>
          <Text style={styles.phoneTime}>9:41</Text>
          <View style={styles.dynamicIsland} />
          <Text style={styles.phoneStatus}>●⌁</Text>
        </View>

        <View style={styles.categoryRow}>
          <View style={[styles.categoryChip, styles.categoryChipActive]}>
            <Text style={[styles.categoryLabel, styles.categoryLabelActive]}>
              All
            </Text>
          </View>
          <View style={styles.categoryChip}>
            <Text numberOfLines={1} style={styles.categoryLabel}>
              Retouch & Enhance
            </Text>
          </View>
          <View style={styles.categoryChip}>
            <Text numberOfLines={1} style={styles.categoryLabel}>
              AI Photos
            </Text>
          </View>
        </View>

        <View style={styles.toolGrid}>
          {TOOL_PREVIEWS.map(tool => (
            <ToolCard key={tool.label} {...tool} />
          ))}
        </View>

        <View pointerEvents="none" style={styles.bottomFade} />
      </View>
    </ScrollView>

    <View style={layout.footer}>
      <PrimaryButton label="Next" onPress={onContinue} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  body: {
    alignItems: 'center',
    paddingHorizontal: spacing.screen,
    paddingTop: 2,
    paddingBottom: 20,
  },
  phone: {
    width: '82%',
    maxWidth: 330,
    height: 430,
    marginTop: 34,
    paddingHorizontal: 12,
    paddingTop: 12,
    borderWidth: 4,
    borderColor: '#292929',
    borderRadius: 42,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    shadowColor: '#8A5A38',
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 7,
  },
  phoneTopBar: {
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  phoneTime: {
    width: 42,
    fontSize: 10,
    fontWeight: '700',
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  dynamicIsland: {
    width: 82,
    height: 24,
    borderRadius: 999,
    backgroundColor: colors.text,
  },
  phoneStatus: {
    width: 42,
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'right',
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  categoryRow: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 10,
  },
  categoryChip: {
    minWidth: 38,
    height: 28,
    marginRight: 6,
    paddingHorizontal: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    backgroundColor: colors.surface,
  },
  categoryChipActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  categoryLabel: {
    maxWidth: 96,
    fontSize: 9,
    fontWeight: '600',
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
  },
  categoryLabelActive: {
    color: colors.surface,
  },
  toolGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  toolCard: {
    width: '48.5%',
    height: 154,
    marginBottom: 8,
    borderRadius: 13,
    overflow: 'hidden',
    backgroundColor: colors.progressInactive,
  },
  toolImage: {
    width: '100%',
    height: '100%',
  },
  toolLabelScrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 8,
    paddingTop: 18,
    paddingBottom: 8,
    backgroundColor: 'rgba(20, 20, 20, 0.42)',
  },
  toolLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.surface,
    fontFamily: typography.fontFamily,
  },
  bottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 38,
    backgroundColor: 'rgba(255, 255, 255, 0.68)',
  },
});

export default ToolsScreen;
