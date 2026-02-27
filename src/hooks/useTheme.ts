<<<<<<< HEAD
import { useColorScheme } from 'react-native';
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
import { useNotesStore } from '../store/notesStore';
import { COLORS } from '../theme';

export const useTheme = () => {
  const settings = useNotesStore(state => state.settings);
<<<<<<< HEAD
  const systemScheme = useColorScheme();

  const isDark =
    settings.theme === 'dark'
      ? true
      : settings.theme === 'light'
      ? false
      : systemScheme === 'dark';

=======

  const isDark = settings.theme === 'dark';
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const accentColor = settings.accentColor || COLORS.primary;

  const colors = {
    primary: accentColor,
    primaryLight: accentColor + '20',
    secondary: COLORS.secondary,
    success: COLORS.success,
    danger: COLORS.danger,
    warning: COLORS.warning,
    background: isDark ? COLORS.backgroundDark : COLORS.backgroundLight,
    surface: isDark ? COLORS.surfaceDark : COLORS.surfaceLight,
    card: isDark ? COLORS.cardDark : COLORS.cardLight,
    textPrimary: isDark ? COLORS.textPrimaryDark : COLORS.textPrimaryLight,
    textSecondary: isDark ? COLORS.textSecondaryDark : COLORS.textSecondaryLight,
    textTertiary: isDark ? COLORS.textTertiaryDark : COLORS.textTertiaryLight,
    border: isDark ? COLORS.borderDark : COLORS.borderLight,
    divider: isDark ? COLORS.dividerDark : COLORS.dividerLight,
    white: COLORS.white,
    black: COLORS.black,
    tagColors: COLORS.tagColors,
  };

  return { isDark, colors, settings };
};
