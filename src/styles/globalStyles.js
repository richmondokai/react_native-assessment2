import { StyleSheet } from 'react-native';
import { spacing, fontSize, fontWeight, borderRadius } from './themes';

/**
 * Global styles that can be reused across components
 */
export const globalStyles = StyleSheet.create({
  // Container styles
  container: {
    flex: 1,
    padding: spacing.md,
  },
  
  containerCentered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  column: {
    flexDirection: 'column',
  },
  
  // Text styles
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.md,
  },
  
  subtitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    marginBottom: spacing.sm,
  },
  
  body: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.normal,
    lineHeight: fontSize.md * 1.5,
  },
  
  caption: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.normal,
  },
  
  textCenter: {
    textAlign: 'center',
  },
  
  textBold: {
    fontWeight: fontWeight.bold,
  },
  
  textMedium: {
    fontWeight: fontWeight.medium,
  },
  
  // Button styles
  button: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  
  buttonSmall: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
  },
  
  buttonText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
  },
  
  buttonTextSmall: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  
  // Input styles
  input: {
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.md,
    minHeight: 48,
  },
  
  inputMultiline: {
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.md,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  
  // Card styles
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  
  cardSmall: {
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  
  // Layout helpers
  flex1: {
    flex: 1,
  },
  
  flex0: {
    flex: 0,
  },
  
  // Margin utilities
  marginTopXs: {
    marginTop: spacing.xs,
  },
  
  marginTopSm: {
    marginTop: spacing.sm,
  },
  
  marginTopMd: {
    marginTop: spacing.md,
  },
  
  marginTopLg: {
    marginTop: spacing.lg,
  },
  
  marginBottomXs: {
    marginBottom: spacing.xs,
  },
  
  marginBottomSm: {
    marginBottom: spacing.sm,
  },
  
  marginBottomMd: {
    marginBottom: spacing.md,
  },
  
  marginBottomLg: {
    marginBottom: spacing.lg,
  },
  
  marginHorizontalMd: {
    marginHorizontal: spacing.md,
  },
  
  marginVerticalMd: {
    marginVertical: spacing.md,
  },
  
  // Padding utilities
  paddingXs: {
    padding: spacing.xs,
  },
  
  paddingSm: {
    padding: spacing.sm,
  },
  
  paddingMd: {
    padding: spacing.md,
  },
  
  paddingLg: {
    padding: spacing.lg,
  },
  
  paddingHorizontalMd: {
    paddingHorizontal: spacing.md,
  },
  
  paddingVerticalMd: {
    paddingVertical: spacing.md,
  },
  
  // Common layouts
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  absoluteFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  
  // Loading state
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  
  // Error state
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  
  // Empty state
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  
  emptySubtext: {
    fontSize: fontSize.md,
    textAlign: 'center',
    opacity: 0.7,
  },
  
  // Separator
  separator: {
    height: 1,
    marginVertical: spacing.md,
  },
  
  separatorHorizontal: {
    width: 1,
    marginHorizontal: spacing.md,
  },
});
