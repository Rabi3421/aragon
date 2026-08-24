import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import BulletRow from '../components/BulletRow';
import PhotoTile from '../components/PhotoTile';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { PHOTO_CHECKLIST, PORTRAITS } from '../data/content';
import { layoutStyles as layout } from '../styles/layout';
import { colors, placeholderTones, typography } from '../theme';

interface PhotoGuideScreenProps {
  photoAdded: boolean;
  onAddPhoto: () => void;
  onBack: () => void;
  onContinue: () => void;
}

const PhotoGuideScreen: React.FC<PhotoGuideScreenProps> = ({
  photoAdded,
  onAddPhoto,
  onBack,
  onContinue,
}) => (
  <View style={layout.flex}>
    <ScreenHeader onBack={onBack} step={1} total={6} />
    <ScrollView
      contentContainerStyle={layout.scrollBody}
      showsVerticalScrollIndicator={false}
    >
      <Text style={layout.title}>Start with one great selfie</Text>
      <Text style={layout.subtitle}>
        A clear photo helps us create a result that feels like you.
      </Text>

      <View
        style={[styles.uploadCard, photoAdded && styles.uploadCardSelected]}
      >
        {photoAdded ? (
          <PhotoTile
            source={PORTRAITS.selfie}
            tone={placeholderTones[4]}
            radius={16}
            style={styles.uploadPhoto}
          />
        ) : (
          <View style={styles.emptyPhoto}>
            <View style={styles.addIcon}>
              <Text style={styles.addIconLabel}>+</Text>
            </View>
            <Text style={styles.emptyTitle}>Add your selfie</Text>
            <Text style={styles.emptyDescription}>
              We’ll use it to preview each edit in the tutorial.
            </Text>
          </View>
        )}
        {photoAdded ? (
          <View style={styles.successPill}>
            <Text style={styles.successPillLabel}>Selfie uploaded</Text>
          </View>
        ) : null}
        <View style={styles.uploadAction}>
          <PrimaryButton
            label={photoAdded ? 'Photo added ✓' : 'Choose a photo'}
            variant={photoAdded ? 'outline' : 'primary'}
            onPress={onAddPhoto}
          />
        </View>
      </View>

      <View style={layout.blockTop}>
        {PHOTO_CHECKLIST.map(item => (
          <BulletRow key={item} label={item} tint={colors.success} />
        ))}
      </View>

      <Text style={layout.helperText}>
        You can add more photos later for even more accurate results.
      </Text>
    </ScrollView>

    <View style={layout.footer}>
      <PrimaryButton
        label="Continue"
        onPress={onContinue}
        disabled={!photoAdded}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  uploadCard: {
    marginTop: 24,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 14,
    shadowColor: '#8A5A38',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  uploadCardSelected: {
    borderColor: colors.borderSelected,
    backgroundColor: colors.peach,
  },
  uploadPhoto: {
    height: 250,
  },
  emptyPhoto: {
    height: 250,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    backgroundColor: colors.peach,
  },
  addIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  addIconLabel: {
    marginTop: -3,
    color: colors.surface,
    fontFamily: typography.fontFamily,
    fontSize: 32,
    fontWeight: '400',
  },
  emptyTitle: {
    marginTop: 14,
    color: colors.text,
    fontFamily: typography.fontFamily,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyDescription: {
    marginTop: 6,
    color: colors.textMuted,
    fontFamily: typography.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  uploadAction: {
    marginTop: 14,
  },
  successPill: {
    position: 'absolute',
    top: 26,
    left: 26,
    borderRadius: 999,
    backgroundColor: colors.success,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  successPillLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.surface,
    fontFamily: typography.fontFamily,
  },
});

export default PhotoGuideScreen;
