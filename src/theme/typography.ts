import { TextStyle } from 'react-native';

export const typography: Record<string, TextStyle> = {
  displayLarge: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  displayMedium: {
    fontSize: 24,
    fontWeight: '700',
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
  },
  headingLarge: {
    fontSize: 22,
    fontWeight: '700',
  },
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400',
  },
  body: {
    fontSize: 14,
    fontWeight: '400',
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
  },
  label: {
    fontSize: 13,
    fontWeight: '400',
  },
  labelBold: {
    fontSize: 13,
    fontWeight: '600',
  },
  value: {
    fontSize: 36,
    fontWeight: '700',
  },
  valueLarge: {
    fontSize: 52,
    fontWeight: '700',
  },
};
