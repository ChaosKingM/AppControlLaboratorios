import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 96,
    gap: 14,
    flexGrow: 1,
  },
  pageTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 30,
  },
  heroCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    gap: 10,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 9999,
  },
  statusText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  labText: {
    fontFamily: 'JetBrainsMono_700Bold',
    lineHeight: 18,
  },
  codeText: {
    fontFamily: 'JetBrainsMono_700Bold',
    lineHeight: 28,
  },
  specsText: {
    fontFamily: 'JetBrainsMono_500Medium',
    lineHeight: 18,
  },
  peripheralsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  peripheralPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  peripheralText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  faultCard: {
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 6,
  },
  faultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  faultTitle: {
    fontFamily: 'Inter_700Bold',
    lineHeight: 17,
  },
  faultBody: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
  },
  primaryCta: {
    height: 48,
    borderRadius: 9999,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  primaryCtaText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    lineHeight: 20,
  },
  adminCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  adminHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  adminBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  adminBadgeText: {
    fontFamily: 'Inter_700Bold',
    lineHeight: 14,
  },
  adminTitle: {
    fontFamily: 'Inter_700Bold',
    lineHeight: 18,
  },
  adminDesc: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 17,
  },
  adminActionBtn: {
    height: 44,
    borderRadius: 9999,
    borderWidth: 1,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  adminActionText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 18,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.65,
  },
});
