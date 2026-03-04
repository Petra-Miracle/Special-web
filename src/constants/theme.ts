// Theme colors and configuration
export const THEME_COLORS = {
  primary: '#4A3728',
  accent: '#C5A059',
  background: '#FAF9F6',
  lightBeige: '#E8DCC4',
  brown: '#D2B48C',
} as const;

export const BIRTHDAY_DATE = '14 / 02';

export const CONFETTI_CONFIG = {
  particleCount: 80,
  spread: 120,
  origin: { y: 0.6 },
  colors: [THEME_COLORS.accent, THEME_COLORS.primary, THEME_COLORS.background] as string[],
};
