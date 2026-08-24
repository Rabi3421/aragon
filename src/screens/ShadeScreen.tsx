import React from 'react';
import {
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
import { PORTRAITS, SHADES } from '../data/content';
import { useComparisonTutorial } from '../hooks/useComparisonTutorial';
import { layoutStyles as layout } from '../styles/layout';
import { colors, spacing, typography } from '../theme';
import type { ShadeId } from '../types';

interface ShadeScreenProps {
  shade: ShadeId;
  onSelect: (shade: ShadeId) => void;
  onBack: () => void;
  onContinue: () => void;
  onSkip: () => void;
}

const ShadeScreen: React.FC<ShadeScreenProps> = ({
  shade,
  onSelect,
  onBack,
  onContinue,
  onSkip,
}) => {
  const { width: screenWidth } = useWindowDimensions();
  const photoWidth = screenWidth - spacing.screen * 2;
  const photoHeight = photoWidth * 1.25;
  const { leftImage, rightImage, divider, selectOption } =
    useComparisonTutorial({
      width: photoWidth,
      initialImage: PORTRAITS.selfie,
      options: SHADES,
      onSelect,
      onComplete: onContinue,
    });
  return (
    <View style={layout.flex}>
      <ScreenHeader onBack={onBack} step={2} total={6} onSkip={onSkip} />
      <ScrollView
        contentContainerStyle={layout.scrollBody}
        showsVerticalScrollIndicator={false}
      >
        <Text style={layout.titleCentered}>
          Adjust your lip color, eye makeup look, etc
        </Text>

        <ComparisonViewport
          accessibilityLabel="Makeup before and after preview"
          divider={divider}
          height={photoHeight}
          leftImage={leftImage}
          rightImage={rightImage}
          style={styles.photo}
          width={photoWidth}
        />

        <View style={styles.swatchRow} accessibilityRole="radiogroup">
          {SHADES.map(option => {
            const active = option.id === shade;
            return (
              <Pressable
                accessibilityLabel={`${option.label} shade`}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
                key={option.id}
                onPress={() => selectOption(option)}
                style={({ pressed }) => [
                  styles.swatchRing,
                  active && styles.swatchRingActive,
                  pressed && styles.swatchPressed,
                ]}
              >
                <View
                  style={[styles.swatch, { backgroundColor: option.color }]}
                >
                  {active ? <Text style={styles.swatchCheck}>✓</Text> : null}
                </View>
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
  swatchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  swatchRing: {
    width: 46,
    height: 46,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchRingActive: {
    borderColor: colors.primary,
  },
  swatchPressed: {
    opacity: 0.7,
  },
  swatch: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchCheck: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.surface,
    fontFamily: typography.fontFamily,
  },
});

export default ShadeScreen;
