import React from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';

interface ComparisonViewportProps {
  leftImage: ImageSourcePropType;
  rightImage: ImageSourcePropType;
  divider: Animated.Value;
  width: number;
  height: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel: string;
}

/**
 * Keeps both full-size images registered to the same viewport and reveals the
 * right image by changing only a right-anchored clipping mask.
 */
const ComparisonViewport: React.FC<ComparisonViewportProps> = ({
  leftImage,
  rightImage,
  divider,
  width,
  height,
  radius = 20,
  style,
  accessibilityLabel,
}) => {
  const revealWidth = Animated.subtract(width, divider);
  const imageSize = { width, height };

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="image"
      style={[styles.viewport, imageSize, { borderRadius: radius }, style]}
    >
      <Image resizeMode="cover" source={leftImage} style={imageSize} />

      <Animated.View
        pointerEvents="none"
        style={[styles.revealMask, { width: revealWidth, height }]}
      >
        <Image
          resizeMode="cover"
          source={rightImage}
          style={[styles.revealImage, imageSize]}
        />
      </Animated.View>

      <Animated.View
        pointerEvents="none"
        style={[styles.divider, { transform: [{ translateX: divider }] }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  viewport: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#E9E2DC',
  },
  revealMask: {
    position: 'absolute',
    top: 0,
    right: 0,
    overflow: 'hidden',
  },
  revealImage: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  divider: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: -1,
    width: 2,
    backgroundColor: '#FFFFFF',
  },
});

export default ComparisonViewport;
