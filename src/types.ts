import type { ImageSourcePropType } from 'react-native';

export type Screen =
  | 'welcome'
  | 'shade'
  | 'background'
  | 'tools'
  | 'goal'
  | 'photoGuide'
  | 'look'
  | 'generating'
  | 'preview'
  | 'signup'
  | 'email'
  | 'verification'
  | 'consent'
  | 'dashboard';

export type ShadeId = 'coral' | 'crimson' | 'nude' | 'rose' | 'plum' | 'blush';

export type BackgroundId = 'arcade' | 'neon' | 'city' | 'studio' | 'garden';

export type GoalId = 'professional' | 'creator' | 'dating' | 'fun';

export type LookId = 'professional' | 'creator' | 'casual';

export type PackId = 'creator' | 'casual' | 'dating';

export type TabId = 'dashboard' | 'photos' | 'editor' | 'generations';

export type PreviewMode = 'before' | 'preview';

export type ButtonVariant = 'primary' | 'outline' | 'text';

export interface ShadeOption {
  id: ShadeId;
  label: string;
  color: string;
  /** The generated look shown on the revealed side of the comparison. */
  image: ImageSourcePropType;
}

export interface BackgroundOption {
  id: BackgroundId;
  label: string;
  image: ImageSourcePropType;
}

export interface GoalOption {
  id: GoalId;
  icon: string;
  title: string;
  description: string;
}

export interface LookOption {
  id: LookId;
  title: string;
  description: string;
  badge: string;
  image: ImageSourcePropType;
  result: ImageSourcePropType;
  placeholder: string;
}

export interface MosaicTile {
  uri: string;
  height: number;
}

/** One column of the welcome mosaic; widths and heights vary per column. */
export interface MosaicColumn {
  widthRatio: number;
  offset: number;
  tiles: MosaicTile[];
}

export interface PackOption {
  id: PackId;
  label: string;
  icon: string;
}
