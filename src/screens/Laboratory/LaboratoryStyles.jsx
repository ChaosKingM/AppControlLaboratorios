import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FAFAFC',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 12,
    flexGrow: 1,
  },
  columnWrapper: {
    gap: 12,
    alignItems: 'stretch',
  },
  gridSpacer: {
    flex: 1,
  },
  bottomNav: {
    backgroundColor: '#FFFFFF',
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: '#ECECF2',
  },
  bottomNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 16,
  },
  navTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navPill: {
    width: 64,
    height: 32,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navPillActive: {
    backgroundColor: '#FCEBEC',
  },
  navLabelActive: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#8A151B',
  },
  navLabelInactive: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#525260',
  },
});
