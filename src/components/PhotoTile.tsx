import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';
import { colors, typography } from '../theme';

interface PhotoTileProps {
  uri?: string;
  source?: ImageSourcePropType;
  tone: string;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  locked?: boolean;
  children?: React.ReactNode;
}

type LoadState = 'loading' | 'ready' | 'failed';

/** Image surface with a stable placeholder for both bundled and remote media. */
const PhotoTile: React.FC<PhotoTileProps> = ({
  uri,
  source,
  tone,
  style,
  radius = 20,
  locked = false,
  children,
}) => {
  const [state, setState] = useState<LoadState>('loading');

  useEffect(() => {
    setState('loading');
  }, [source, uri]);

  return (
    <View
      style={[
        styles.container,
        { borderRadius: radius, backgroundColor: tone },
        style,
      ]}
    >
      {state !== 'failed' ? (
        <Image
          accessibilityIgnoresInvertColors
          source={source ?? { uri: uri ?? '' }}
          style={styles.image}
          resizeMode="cover"
          onLoad={() => setState('ready')}
          onError={() => setState('failed')}
        />
      ) : null}

      {state === 'loading' ? (
        <View style={styles.centered}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      ) : null}

      {state === 'failed' ? (
        <View style={styles.centered}>
          <Text style={styles.fallbackIcon}>🖼️</Text>
          <Text style={styles.fallbackLabel}>Photo preview</Text>
        </View>
      ) : null}

      {locked ? (
        <View style={styles.lockOverlay}>
          <Text style={styles.lockIcon}>🔒</Text>
        </View>
      ) : null}

      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  centered: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackIcon: {
    fontSize: 20,
    fontFamily: typography.fontFamily,
  },
  fallbackLabel: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    fontFamily: typography.fontFamily,
  },
  lockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    fontSize: 22,
    fontFamily: typography.fontFamily,
  },
});

export default PhotoTile;
