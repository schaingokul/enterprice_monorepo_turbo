import { StyleSheet } from 'react-native';

export const drawerColors = {
  background: '#222222',
  rail: '#646668',
  active: '#F06A69',
  inactive: '#A0A0A0',
  footer: '#38282A',
  footerIcon: '#F4D8D2',
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: drawerColors.background,
  },
  backgroundArt: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 18,
    paddingBottom: 12,
  },
  brandArea: {
    height: 205,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 5,
  },
  brandMark: {
    fontSize: 55,
    lineHeight: 68,
    textAlign: 'center',
  },
  menuList: {
    paddingTop: 3,
  },
  menuItem: {
    minHeight: 57,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemPressed: {
    opacity: 0.7,
  },
  iconRail: {
    width: 96,
    paddingLeft: 16,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    paddingRight: 14,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  footer: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    paddingBottom: 12,
  },
  footerAction: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: drawerColors.footer,
  },
});
