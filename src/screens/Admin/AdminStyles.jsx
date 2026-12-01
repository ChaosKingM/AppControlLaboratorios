import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  flex: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 80,
    gap: 14,
    flexGrow: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 80,
    gap: 10,
    flexGrow: 1,
  },
  sectionHeader: {
    gap: 12,
    marginBottom: 4,
  },
  pageTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 28,
  },
  formCard: {
    width: '100%',
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    gap: 14,
  },
  fieldLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  peripheralChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingLeft: 11,
    paddingRight: 12,
    paddingVertical: 7,
    borderRadius: 9999,
    borderWidth: 1,
  },
  peripheralChipLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  primaryCta: {
    height: 48,
    borderRadius: 9999,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  primaryCtaText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
    color: '#FFFFFF',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 18,
    width: '100%',
  },
  infoBannerText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 17,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  summaryPill: {
    flex: 1,
    borderRadius: 9999,
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryPillText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 15,
  },
  refreshRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '100%',
  },
  updatedText: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 16,
  },
  searchBox: {
    height: 44,
    borderRadius: 9999,
    borderWidth: 1,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
  },
  quickFiltersScroll: {
    flexGrow: 0,
    width: '100%',
  },
  quickFiltersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 8,
  },
  quickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
    borderWidth: 1,
  },
  quickChipText: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 15,
  },
  quickChipTextActive: {
    fontFamily: 'Inter_600SemiBold',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.7,
  },
});
