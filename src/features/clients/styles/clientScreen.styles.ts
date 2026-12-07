import { COLORS } from "@/shared/themes/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.atelierCream,
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.deeoBurgundy,
    letterSpacing: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.ink,
    marginTop: 2,
  },
  addCircleBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.deeoBurgundy,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.blushSand,
    marginBottom: 16,
    gap: 24,
  },
  tabBtn: {
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabBtn: {
    borderBottomColor: COLORS.deeoBurgundy,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.warmTaupe,
  },
  activeTabText: {
    color: COLORS.deeoBurgundy,
    fontWeight: '700',
  },
});