import { StyleSheet } from 'react-native';
import { COLORS } from '@/shared/themes/colors';

export const styles = StyleSheet.create({
  card: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.blushSand,
    borderRadius: 17,
    backgroundColor: COLORS.warmIvory,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#69595a',
    fontSize: 11,
    fontWeight: '700',
  },
  details: {
    flex: 1,
    marginLeft: 11,
  },
  name: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  metadata: {
    marginTop: 3,
    color: COLORS.warmTaupe,
    fontSize: 9,
  },
  date: {
    marginTop: 6,
    color: COLORS.deeoBurgundy,
    fontSize: 8,
    fontWeight: '500',
  },
});