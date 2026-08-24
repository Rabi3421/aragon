import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';

export const layoutStyles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollBody: {
    paddingHorizontal: spacing.screen,
    paddingTop: 10,
    paddingBottom: 28,
  },
  footer: {
    paddingHorizontal: spacing.screen,
    paddingTop: 12,
    paddingBottom: spacing.footerBottom,
    backgroundColor: colors.background,
  },
  secondaryAction: {
    marginTop: 10,
  },
  title: {
    marginTop: 22,
    fontSize: 29,
    fontWeight: '700',
    lineHeight: 35,
    letterSpacing: -0.5,
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  titleCentered: {
    marginTop: 18,
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 32,
    letterSpacing: -0.5,
    textAlign: 'center',
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 22,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
  },
  subtitleTight: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 21,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    fontFamily: typography.fontFamily,
  },
  cardBody: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
    fontFamily: typography.fontFamily,
  },
  helperText: {
    marginTop: 18,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '600',
    color: colors.textMuted,
    fontFamily: typography.fontFamily,
  },
  blockTop: {
    marginTop: 24,
  },
  centeredText: {
    textAlign: 'center',
  },
});
