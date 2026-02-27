export const COLORS = {
  primary: '#5B67F1',
  primaryLight: '#7B85F4',
  primaryDark: '#3D4ED4',
  secondary: '#FFB547',
  success: '#22C55E',
  danger: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  // Light theme
  backgroundLight: '#F9FAFB',
  surfaceLight: '#FFFFFF',
  cardLight: '#FFFFFF',
  textPrimaryLight: '#111827',
  textSecondaryLight: '#6B7280',
  textTertiaryLight: '#9CA3AF',
  borderLight: '#E5E7EB',
  dividerLight: '#F3F4F6',

  // Dark theme
  backgroundDark: '#121212',
  surfaceDark: '#1E1E1E',
  cardDark: '#252525',
  textPrimaryDark: '#F9FAFB',
  textSecondaryDark: '#9CA3AF',
  textTertiaryDark: '#6B7280',
  borderDark: '#374151',
  dividerDark: '#1F2937',

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Tag colors
  tagColors: [
    '#5B67F1', '#FFB547', '#22C55E', '#EF4444',
    '#8B5CF6', '#06B6D4', '#F97316', '#EC4899',
  ],
<<<<<<< HEAD

  // Note background color palette
  noteColors: [
    { key: 'none', light: 'transparent', dark: 'transparent', label: 'Default' },
    { key: 'lavender', light: '#EDE9FF', dark: '#2D2545', label: 'Lavender' },
    { key: 'mint', light: '#D1FAE5', dark: '#1A3A2A', label: 'Mint' },
    { key: 'peach', light: '#FEE2CC', dark: '#3A2010', label: 'Peach' },
    { key: 'sky', light: '#DBEAFE', dark: '#1A2D4A', label: 'Sky' },
    { key: 'rose', light: '#FCE7F3', dark: '#3A1A2D', label: 'Rose' },
    { key: 'lemon', light: '#FEF9C3', dark: '#3A380A', label: 'Lemon' },
    { key: 'blush', light: '#FFE4E6', dark: '#3A1A1F', label: 'Blush' },
  ],

  // Mood icons/colors
  moodColors: {
    happy: '#22C55E',
    excited: '#FFB547',
    neutral: '#6B7280',
    anxious: '#8B5CF6',
    sad: '#3B82F6',
  },
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
  xxxl: 36,
} as const;

export const FONT_WEIGHT = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const SHADOW = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 400,
};
