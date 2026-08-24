import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import PhotoTile from '../components/PhotoTile';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { PORTRAITS } from '../data/content';
import { layoutStyles as layout } from '../styles/layout';
import { colors, typography } from '../theme';
import type { LookOption, PreviewMode } from '../types';

const PREVIEW_MODES: PreviewMode[] = ['before', 'preview'];

interface PreviewScreenProps {
  look: LookOption;
  onBack: () => void;
  onTryAnother: () => void;
  onUnlock: () => void;
}

const PreviewScreen: React.FC<PreviewScreenProps> = ({
  look,
  onBack,
  onTryAnother,
  onUnlock,
}) => {
  const [mode, setMode] = useState<PreviewMode>('preview');

  return (
    <View style={layout.flex}>
      <ScreenHeader onBack={onBack} />
      <ScrollView
        contentContainerStyle={layout.scrollBody}
        showsVerticalScrollIndicator={false}
      >
        <Text style={layout.title}>Here’s your first preview</Text>
        <Text style={layout.subtitle}>
          Created for your selected goal and style.
        </Text>

        <PhotoTile
          source={mode === 'preview' ? look.result : PORTRAITS.selfie}
          tone={look.placeholder}
          radius={20}
          style={styles.photo}
        >
          <View style={styles.badge}>
            <Text style={styles.badgeLabel}>
              {mode === 'preview' ? look.badge : 'Your selfie'}
            </Text>
          </View>
        </PhotoTile>

        <View style={styles.segmentedControl}>
          {PREVIEW_MODES.map(option => {
            const active = mode === option;
            return (
              <Pressable
                key={option}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setMode(option)}
                style={[styles.segment, active && styles.segmentActive]}
              >
                <Text
                  style={[styles.segmentLabel, active && styles.labelActive]}
                >
                  {option === 'before' ? 'Before' : 'Preview'}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.insightCard}>
          <Text style={layout.cardTitle}>Why this works</Text>
          <Text style={layout.cardBody}>
            Clean framing and natural lighting create a confident, approachable
            first impression.
          </Text>
        </View>
      </ScrollView>

      <View style={layout.footer}>
        <PrimaryButton label="Unlock my full photo pack" onPress={onUnlock} />
        <View style={layout.secondaryAction}>
          <PrimaryButton
            label="Try another style"
            variant="text"
            onPress={onTryAnother}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  photo: {
    marginTop: 22,
    height: 340,
    shadowColor: '#8A5A38',
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  badge: {
    position: 'absolute',
    top: 14,
    left: 14,
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  badgeLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.surface,
    fontFamily: typography.fontFamily,
  },
  segmentedControl: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 16,
    padding: 4,
    borderRadius: 999,
    backgroundColor: colors.progressInactive,
  },
  segment: {
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 999,
  },
  segmentActive: {
    backgroundColor: colors.surface,
  },
  segmentLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
  },
  labelActive: {
    color: colors.text,
  },
  insightCard: {
    marginTop: 20,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
  },
});

export default PreviewScreen;
