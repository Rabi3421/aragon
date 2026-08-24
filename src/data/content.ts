import type {
  BackgroundOption,
  GoalOption,
  LookId,
  LookOption,
  MosaicColumn,
  PackOption,
  ShadeOption,
} from '../types';
import { placeholderTones } from '../theme';

const photo = (id: string, width = 700): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

/** One coherent identity anchors every personalized moment in the prototype. */
export const PORTRAITS = {
  selfie: require('../assets/portraits/selfie.jpg'),
  professional: require('../assets/portraits/look-professional.jpg'),
  creator: require('../assets/portraits/look-creator.jpg'),
  casual: require('../assets/portraits/look-casual.jpg'),
} as const;

export const BACKGROUND_BASE_IMAGE = PORTRAITS.selfie;

/** The uploaded identity stays fixed while only the environment changes. */
export const BACKGROUNDS: BackgroundOption[] = [
  {
    id: 'arcade',
    label: 'Arcade',
    image: require('../assets/backgrounds/female-arcade.jpg'),
  },
  {
    id: 'neon',
    label: 'Neon lights',
    image: require('../assets/backgrounds/female-neon.jpg'),
  },
  {
    id: 'city',
    label: 'City',
    image: require('../assets/backgrounds/female-city.jpg'),
  },
  {
    id: 'studio',
    label: 'Creative studio',
    image: PORTRAITS.selfie,
  },
  {
    id: 'garden',
    label: 'Garden',
    image: require('../assets/backgrounds/female-garden.jpg'),
  },
];

const tile = (id: string, height: number) => ({
  uri: photo(id, 560),
  height,
});

/**
 * Full-bleed welcome mosaic. Column widths, vertical offsets and tile heights
 * all vary so the wall reads as an irregular collage rather than a grid.
 */
export const MOSAIC: MosaicColumn[] = [
  {
    widthRatio: 0.34,
    offset: -46,
    tiles: [
      tile('1573497019940-1c28c88b4f3e', 200),
      tile('1502685104226-ee32379fefbe', 150),
      tile('1544005313-94ddf0286df2', 245),
      tile('1552058544-f2b08422138a', 175),
    ],
  },
  {
    widthRatio: 0.46,
    offset: -96,
    tiles: [
      tile('1500648767791-00dcc994a43e', 265),
      tile('1492562080023-ab3db95bfbce', 180),
      tile('1534528741775-53994a69daeb', 235),
      tile('1487412720507-e7ab37603c6f', 200),
    ],
  },
  {
    widthRatio: 0.3,
    offset: -18,
    tiles: [
      tile('1494790108377-be9c29b29330', 155),
      tile('1522075469751-3a6694fb2f61', 220),
      tile('1508214751196-bcfd4ca60f91', 165),
      tile('1521119989659-a83eee488004', 240),
    ],
  },
  {
    widthRatio: 0.44,
    offset: -70,
    tiles: [
      tile('1463453091185-61582044d556', 240),
      tile('1509967419530-da38b4704bc6', 165),
      tile('1560250097-0b93528c311a', 260),
      tile('1517841905240-472988babdf9', 185),
    ],
  },
  {
    widthRatio: 0.36,
    offset: -30,
    tiles: [
      tile('1531746020798-e6953c6e8e04', 185),
      tile('1541823709867-1b206113eafd', 250),
      tile('1529626455594-4ff0802cfb7e', 170),
      tile('1546525848-3ce03ca516f6', 225),
    ],
  },
];

/** Shades sampled from the reference recording's swatch row. */
export const SHADES: ShadeOption[] = [
  {
    id: 'coral',
    label: 'Coral',
    color: '#E96B2B',
    image: require('../assets/portraits/makeup-coral.jpg'),
  },
  {
    id: 'crimson',
    label: 'Crimson',
    color: '#C31D3A',
    image: require('../assets/portraits/makeup-crimson.jpg'),
  },
  {
    id: 'nude',
    label: 'Nude',
    color: '#E5A092',
    image: require('../assets/portraits/selfie.jpg'),
  },
  {
    id: 'rose',
    label: 'Rose',
    color: '#D5577A',
    image: require('../assets/portraits/makeup-rose.jpg'),
  },
  {
    id: 'plum',
    label: 'Plum',
    color: '#6B1D2C',
    image: require('../assets/portraits/makeup-plum.jpg'),
  },
  {
    id: 'blush',
    label: 'Blush',
    color: '#D3B5A7',
    image: require('../assets/portraits/makeup-blush.jpg'),
  },
];

export const GOALS: GoalOption[] = [
  {
    id: 'professional',
    icon: '💼',
    title: 'Professional profile',
    description: 'LinkedIn, resumes and work',
  },
  {
    id: 'creator',
    icon: '✨',
    title: 'Creator content',
    description: 'Social media and personal brand',
  },
  {
    id: 'dating',
    icon: '❤️',
    title: 'Dating profile',
    description: 'Natural, confident first impressions',
  },
  {
    id: 'fun',
    icon: '🎉',
    title: 'Just for fun',
    description: 'Explore a new version of you',
  },
];

export const LOOKS: LookOption[] = [
  {
    id: 'professional',
    title: 'Professional',
    description: 'Clean, confident, polished',
    badge: 'Professional look',
    image: PORTRAITS.professional,
    result: PORTRAITS.professional,
    placeholder: placeholderTones[3],
  },
  {
    id: 'creator',
    title: 'Creator',
    description: 'Modern, expressive, vibrant',
    badge: 'Creator look',
    image: PORTRAITS.creator,
    result: PORTRAITS.creator,
    placeholder: placeholderTones[2],
  },
  {
    id: 'casual',
    title: 'Casual',
    description: 'Natural, warm, effortless',
    badge: 'Casual look',
    image: PORTRAITS.casual,
    result: PORTRAITS.casual,
    placeholder: placeholderTones[0],
  },
];

export const PHOTO_CHECKLIST: string[] = [
  'Face clearly visible',
  'Good natural lighting',
  'No sunglasses or heavy filters',
];

export const GENERATING_MESSAGES: string[] = [
  'Matching your selected style…',
  'Refining natural details…',
  'Preparing your preview…',
];

export const SIGNUP_BENEFITS: string[] = [
  '40+ AI-generated variations',
  'Professional, creator and casual looks',
  'Save and download your favourites',
];

export const NEXT_PACKS: PackOption[] = [
  { id: 'creator', label: 'Creator', icon: '✨' },
  { id: 'casual', label: 'Casual', icon: '🌿' },
  { id: 'dating', label: 'Dating', icon: '❤️' },
];

export const getLook = (id: LookId | null): LookOption | null =>
  LOOKS.find(look => look.id === id) ?? null;
