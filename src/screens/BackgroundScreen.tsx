import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import ComparisonViewport from '../components/ComparisonViewport';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { BACKGROUND_BASE_IMAGE, BACKGROUNDS } from '../data/content';
import { useComparisonTutorial } from '../hooks/useComparisonTutorial';
import { layoutStyles as layout } from '../styles/layout';
import { colors, spacing, typography } from '../theme';
import type { BackgroundId } from '../types';

interface BackgroundScreenProps {
  background: BackgroundId;
  onSelect: (background: BackgroundId) => void;
  onBack: () => void;
  onContinue: () => void;
  onSkip: () => void;
}

const BackgroundScreen: React.FC<BackgroundScreenProps> = ({
  background,
  onSelect,
  onBack,
  onContinue,
  onSkip,
}) => {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const photoWidth = screenWidth - spacing.screen * 2;
  const photoHeight = Math.min(photoWidth * 1.15, screenHeight * 0.45);
  const optionSize = Math.min(68, (photoWidth - 32) / BACKGROUNDS.length);
  const { leftImage, rightImage, divider, selectOption } =
    useComparisonTutorial({
      width: photoWidth,
      initialImage: BACKGROUND_BASE_IMAGE,
      options: BACKGROUNDS,
      onSelect,
      onComplete: onContinue,
    });
  return (
    <View style={layout.flex}>
      <ScreenHeader onBack={onBack} step={3} total={6} onSkip={onSkip} />
      <ScrollView
        contentContainerStyle={layout.scrollBody}
        showsVerticalScrollIndicator={false}
      >
        <Text
          accessibilityLabel="Visualize yourself in different backgrounds"
          accessibilityRole="header"
          style={layout.titleCentered}
        >
          Visualize yourself in{`\n`}different backgrounds
        </Text>

        <ComparisonViewport
          accessibilityLabel="Background before and after preview"
          divider={divider}
          height={photoHeight}
          leftImage={leftImage}
          rightImage={rightImage}
          style={styles.photo}
          width={photoWidth}
        />

        <View style={styles.optionRow} accessibilityRole="radiogroup">
          {BACKGROUNDS.map(option => {
            const active = option.id === background;
            return (
              <Pressable
                key={option.id}
                accessibilityLabel={`${option.label} background`}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
                onPress={() => selectOption(option)}
                style={({ pressed }) => [
                  styles.optionRing,
                  { width: optionSize, height: optionSize },
                  active && styles.optionRingActive,
                  pressed && styles.optionPressed,
                ]}
              >
                <Image
                  accessibilityIgnoresInvertColors
                  resizeMode="cover"
                  source={option.image}
                  style={styles.thumbnailImage}
                />
                {active ? (
                  <View style={styles.checkBadge}>
                    <Text style={styles.check}>✓</Text>
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={layout.footer}>
        <PrimaryButton label="Next" onPress={onContinue} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  photo: {
    marginTop: 22,
    shadowColor: '#8A5A38',
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  optionRing: {
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
    backgroundColor: colors.progressInactive,
  },
  optionRingActive: {
    borderColor: colors.primary,
  },
  optionPressed: {
    opacity: 0.7,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    transform: [{ scale: 1.18 }],
  },
  checkBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  check: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: typography.fontFamily,
  },
});

export default BackgroundScreen;
