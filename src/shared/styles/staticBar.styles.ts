
import { StyleSheet } from "react-native";
import { COLORS } from "@/shared/themes/colors";

export const styles = StyleSheet.create({
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.deeoBurgundy,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  nameInitial: {
    color: COLORS.warmIvory,
    fontSize: 15,
    fontWeight: "700",
  },

  onlineDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.camel,
    position: "absolute",
    top: 0,
    right: 0,
    borderWidth: 2,
    borderColor: COLORS.atelierCream,
  },

  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },

  title: {
    fontSize: 14,
    color: COLORS.warmTaupe,
  },

  contentText: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.ink,
    marginTop: 2,
  },
});
