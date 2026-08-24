import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import PhotoTile from '../components/PhotoTile';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { LOOKS } from '../data/content';
import { layoutStyles as layout } from '../styles/layout';
import { colors, typography } from '../theme';
import type { LookId } from '../types';

interface LookScreenProps {
  look: LookId | null;
  onSelect: (look: LookId) => void;
  onBack: () => void;
  onContinue: () => void;
  onSkip: () => void;
}

const LookScreen: React.FC<LookScreenProps> = ({
  look,
  onSelect,
  onBack,
  onContinue,
  onSkip,
}) => (
  <View style={layout.flex}>
    <ScreenHeader onBack={onBack} step={6} total={6} onSkip={onSkip} />
    <ScrollView
      contentContainerStyle={layout.scrollBody}
      showsVerticalScrollIndicator={false}
    >
      <Text style={layout.title}>Choose your first look</Text>
      <Text style={layout.subtitle}>
        You can explore more looks after your preview.
      </Text>

      <View style={layout.blockTop} accessibilityRole="radiogroup">
        {LOOKS.map(option => {
          const selected = look === option.id;
          return (
            <Pressable
              key={option.id}
              accessibilityLabel={`${option.title}: ${option.description}`}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => onSelect(option.id)}
              style={({ pressed }) => [
                styles.card,
                selected && styles.cardSelected,
                pressed && !selected && styles.cardPressed,
              ]}
            >
              <PhotoTile
                source={option.image}
                tone={option.placeholder}
                radius={16}
                style={styles.photo}
              />
              <View style={styles.copy}>
                <Text style={layout.cardTitle}>{option.title}</Text>
                <Text style={layout.cardBody}>{option.description}</Text>
              </View>
              <View
                style={[styles.checkCircle, selected && styles.checkSelected]}
              >
                {selected ? <Text style={styles.checkGlyph}>✓</Text> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>

    <View style={layout.footer}>
      <PrimaryButton
        label="Continue"
        onPress={onContinue}
        disabled={look === null}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 14,
  },
  cardSelected: {
    borderColor: colors.borderSelected,
    backgroundColor: colors.peach,
  },
  cardPressed: {
    backgroundColor: colors.peach,
  },
  photo: {
    width: 92,
    height: 116,
  },
  copy: {
    flex: 1,
    marginLeft: 14,
  },
  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkGlyph: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.surface,
    fontFamily: typography.fontFamily,
  },
});

export default LookScreen;
