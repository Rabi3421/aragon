import React, { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import PhotoTile from '../components/PhotoTile';
import PrimaryButton from '../components/PrimaryButton';
import { MOSAIC } from '../data/content';
import { colors, placeholderTones, spacing, typography } from '../theme';

const RATING_BADGE: ImageSourcePropType = require('../assets/rating.png');
const TRUST_BADGE: ImageSourcePropType = require('../assets/number.png');
const MOSAIC_SETS = [0, 1] as const;
const FADE_SLICES = Array.from({ length: 44 }, (_, index) => index);
const TOP_SCRIM_SLICES = Array.from({ length: 10 }, (_, index) => index);

interface MosaicMarqueeProps {
  screenWidth: number;
}

const MosaicMarquee: React.FC<MosaicMarqueeProps> = ({ screenWidth }) => {
  const drift = useRef(new Animated.Value(0)).current;
  const columnWidth = (ratio: number): number =>
    Math.round(screenWidth * ratio);
  const setWidth = useMemo(
    () =>
      MOSAIC.reduce(
        (total, column) => total + Math.round(screenWidth * column.widthRatio),
        0,
      ),
    [screenWidth],
  );

  useEffect(() => {
    drift.setValue(0);
    const animation = Animated.loop(
      Animated.timing(drift, {
        toValue: -setWidth,
        duration: Math.round((setWidth / 15) * 1000),
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [drift, setWidth]);

  return (
    <Animated.View
      style={[styles.mosaicTrack, { transform: [{ translateX: drift }] }]}
    >
      {MOSAIC_SETS.map(set =>
        MOSAIC.map((column, columnIndex) => (
          <View
            key={`${set}-${columnIndex}`}
            style={[
              styles.mosaicColumn,
              {
                width: columnWidth(column.widthRatio),
                marginTop: column.offset,
              },
            ]}
          >
            {column.tiles.map((tile, tileIndex) => (
              <PhotoTile
                key={`${set}-${tile.uri}`}
                uri={tile.uri}
                tone={placeholderTones[(columnIndex + tileIndex) % 6]}
                radius={16}
                style={[styles.mosaicTile, { height: tile.height }]}
              />
            ))}
          </View>
        )),
      )}
    </Animated.View>
  );
};

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.fill}>
      <View style={styles.mosaic}>
        <MosaicMarquee screenWidth={width} />

        <View pointerEvents="none" style={styles.topScrim}>
          {TOP_SCRIM_SLICES.map(index => (
            <View
              key={index}
              style={[
                styles.fadeSlice,
                {
                  opacity:
                    0.8 * (1 - (index + 1) / TOP_SCRIM_SLICES.length) ** 1.4,
                },
              ]}
            />
          ))}
        </View>

        <View pointerEvents="none" style={styles.bottomFade}>
          {FADE_SLICES.map(index => (
            <View
              key={index}
              style={[
                styles.fadeSlice,
                {
                  opacity: Math.pow((index + 1) / FADE_SLICES.length, 1.7),
                },
              ]}
            />
          ))}
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.proofRow}>
          <Image
            accessibilityLabel="Average rating 4.8 out of 5"
            resizeMode="contain"
            source={RATING_BADGE}
            style={styles.proofBadge}
          />
          <Image
            accessibilityLabel="Trusted by over 2,683,000 professionals"
            resizeMode="contain"
            source={TRUST_BADGE}
            style={styles.proofBadge}
          />
        </View>

        <Text style={styles.title}>Welcome to Aragon</Text>
        <Text style={styles.subtitle}>
          Stunning photos, videos, edits,{`\n`}and perfect headshots.
        </Text>

        <View style={styles.action}>
          <PrimaryButton label="Continue" onPress={onStart} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  mosaic: {
    flex: 1,
    marginTop: -spacing.statusBarTop,
    overflow: 'hidden',
  },
  mosaicTrack: {
    flexDirection: 'row',
    height: '100%',
  },
  mosaicColumn: {
    paddingHorizontal: 4,
  },
  mosaicTile: {
    marginBottom: 8,
  },
  bottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 170,
  },
  topScrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: spacing.statusBarTop + 10,
  },
  fadeSlice: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.footerBottom,
  },
  proofRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  proofBadge: {
    flex: 1,
    height: 92,
    marginHorizontal: 2,
  },
  title: {
    fontSize: 29,
    fontWeight: '700',
    lineHeight: 35,
    letterSpacing: -0.5,
    textAlign: 'center',
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
  },
  action: {
    marginTop: 22,
  },
});

export default WelcomeScreen;
