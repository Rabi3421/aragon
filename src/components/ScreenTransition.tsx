import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import type { Screen } from '../types';

interface ScreenTransitionProps {
  screenKey: Screen;
  children: React.ReactNode;
}

/** Provides a subtle transition while keeping navigation implementation-free. */
const ScreenTransition: React.FC<ScreenTransitionProps> = ({
  screenKey,
  children,
}) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [progress, screenKey]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [16, 0],
  });

  return (
    <Animated.View
      style={[styles.fill, { opacity: progress, transform: [{ translateY }] }]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});

export default ScreenTransition;
