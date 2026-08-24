import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import PhotoTile from '../components/PhotoTile';
import { GENERATING_MESSAGES } from '../data/content';
import { layoutStyles as layout } from '../styles/layout';
import { colors, spacing, typography } from '../theme';
import type { LookOption } from '../types';

interface GeneratingScreenProps {
  look: LookOption;
  onDone: () => void;
}

const GeneratingScreen: React.FC<GeneratingScreenProps> = ({
  look,
  onDone,
}) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1600,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [pulse]);

  useEffect(() => {
    const ticker = setInterval(() => {
      setMessageIndex(current =>
        Math.min(current + 1, GENERATING_MESSAGES.length - 1),
      );
    }, 1100);
    const finish = setTimeout(onDone, 3500);
    return () => {
      clearInterval(ticker);
      clearTimeout(finish);
    };
  }, [onDone]);

  const ringStyle = {
    opacity: pulse.interpolate({
      inputRange: [0, 1],
      outputRange: [0.55, 0],
    }),
    transform: [
      {
        scale: pulse.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.16],
        }),
      },
    ],
  };

  return (
    <View style={styles.root}>
      <Text style={styles.wordmark}>aragon</Text>

      <View style={styles.stage}>
        <Animated.View style={[styles.pulseRing, ringStyle]} />
        <PhotoTile
          source={look.result}
          tone={look.placeholder}
          radius={24}
          style={styles.photo}
        />
      </View>

      <Text style={[layout.title, layout.centeredText]}>
        Creating your first look
      </Text>
      <Text style={[layout.subtitle, layout.centeredText]}>
        {GENERATING_MESSAGES[messageIndex]}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.helper}>Your photos stay private and secure.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: spacing.screen,
    paddingTop: 18,
    paddingBottom: 24,
  },
  wordmark: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -1,
    color: colors.text,
    textAlign: 'center',
    fontFamily: typography.fontFamily,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: {
    width: 232,
    height: 300,
    shadowColor: '#8A5A38',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  pulseRing: {
    position: 'absolute',
    width: 262,
    height: 330,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  footer: {
    marginTop: 28,
  },
  helper: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    color: colors.textMuted,
    fontFamily: typography.fontFamily,
  },
});

export default GeneratingScreen;
