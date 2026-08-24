import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import SelectionCard from '../components/SelectionCard';
import { GOALS } from '../data/content';
import { layoutStyles as layout } from '../styles/layout';
import type { GoalId } from '../types';

interface GoalScreenProps {
  goal: GoalId | null;
  onSelect: (goal: GoalId) => void;
  onBack: () => void;
  onContinue: () => void;
  onSkip: () => void;
}

const GoalScreen: React.FC<GoalScreenProps> = ({
  goal,
  onSelect,
  onBack,
  onContinue,
  onSkip,
}) => (
  <View style={layout.flex}>
    <ScreenHeader onBack={onBack} step={5} total={6} onSkip={onSkip} />
    <ScrollView
      contentContainerStyle={layout.scrollBody}
      showsVerticalScrollIndicator={false}
    >
      <Text style={layout.title}>What are you creating photos for?</Text>
      <Text style={layout.subtitle}>
        We’ll tailor your first photo pack around your goal.
      </Text>

      <View style={layout.blockTop} accessibilityRole="radiogroup">
        {GOALS.map(option => (
          <SelectionCard
            key={option.id}
            icon={option.icon}
            title={option.title}
            description={option.description}
            selected={goal === option.id}
            onPress={() => onSelect(option.id)}
          />
        ))}
      </View>
    </ScrollView>

    <View style={layout.footer}>
      <PrimaryButton
        label="Continue"
        onPress={onContinue}
        disabled={goal === null}
      />
    </View>
  </View>
);

export default GoalScreen;
