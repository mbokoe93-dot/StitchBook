import { StyleSheet } from "react-native";
import { COLORS } from "@/shared/themes/colors";

export const styles = StyleSheet.create({
  actionCard: {
    flex: 1,
    backgroundColor: COLORS.warmIvory,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.atelierCream,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.ink,
    lineHeight: 21,
  },
  actionSub: {
    fontSize: 12,
    color: COLORS.warmTaupe,
    marginTop: 6,
  },
});