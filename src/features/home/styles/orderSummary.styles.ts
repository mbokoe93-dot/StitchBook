import { StyleSheet } from "react-native";
import { COLORS } from "@/shared/themes/colors";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.deeoBurgundy,
    borderRadius: 24,
    padding: 22,
    marginVertical: 6,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subtitle: {
    color: COLORS.roseClay,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  badge: {
    backgroundColor: `${COLORS.warmIvory}24`,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: COLORS.blushSand,
    fontSize: 12,
    fontWeight: '600',
  },
  mainNumber: {
    color: COLORS.warmIvory,
    fontSize: 34,
    fontWeight: '700',
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: `${COLORS.warmIvory}26`,
    marginVertical: 18,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
  },
  verticalLine: {
    width: 1,
    height: 28,
    backgroundColor: `${COLORS.warmIvory}26`,
    marginRight: 14,
  },
  statNumber: {
    color: COLORS.warmIvory,
    fontSize: 20,
    fontWeight: '700',
  },
  statLabel: {
    color: COLORS.roseClay,
    fontSize: 12,
    marginTop: 2,
  },
});