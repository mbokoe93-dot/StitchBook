import { StyleSheet } from "react-native";
import { COLORS } from "@/shared/themes/colors";

export const styles = StyleSheet.create({
    row: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 10,
  },
  box: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: COLORS.warmTaupe,
    backgroundColor: COLORS.warmIvory,
    alignItems: "center",
    justifyContent: "center",
  },
  boxChecked: {
    borderColor: COLORS.oxblood,
    backgroundColor: COLORS.oxblood,
  },
  checkmark: {
    width: 10,
    height: 5,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: COLORS.warmIvory,
    transform: [{ rotate: "-45deg" }],
    marginTop: -2,
  },
  label: {
    color: COLORS.ink,
    fontWeight: "bold"
  },
})