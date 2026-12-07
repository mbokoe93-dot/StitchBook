import { StyleSheet } from "react-native";
import { COLORS } from "@/shared/themes/colors";

export const styles = StyleSheet.create({
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    width: "100%",
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.sage,
  },
  dividerText: {
    color: COLORS.warmTaupe,
    fontSize: 12,
    letterSpacing: 1,
  },
});