import {COLORS} from '@/shared/themes/colors';
import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.warmIvory,
    borderTopWidth: 1,
    borderTopColor: COLORS.atelierCream,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabLabel: {
    fontSize: 11,
    color: COLORS.warmTaupe,
    marginTop: 4,
    fontWeight: '500',
  },
  activeLabel: {
    color: COLORS.deeoBurgundy,
    fontWeight: '700',
  },
  centerSpace: {
    alignItems: 'center',
    flex: 1,
    marginTop: -24,
  },
  plusButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.deeoBurgundy,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.deeoBurgundy,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
});