import { COLORS } from "@/shared/themes/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    padding: 10,
    backgroundColor: COLORS.atelierCream,
  },

  scrollContainer: {
    flex: 1,
  },

  scrollView: {
    flexGrow: 1,
    gap: 20,
  },

  logoSession: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoControl: {
    paddingHorizontal: 40,
  },
  loginIconCircle: {
    height: 40,
    width: 40,
    borderRadius: 25,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    borderColor: COLORS.sage,
    backgroundColor: COLORS.warmIvory,
  },

  atText: {
    letterSpacing: 4,
    color: COLORS.oxblood,
    fontWeight: "700",
  },

  boldText: {
    fontSize: 39,
    fontWeight: "bold",
  },

  clientText: {
    letterSpacing: 1,
  },

  textInput: {
    fontWeight: "bold",
  },
  errorText: {
    color: "#B42318",
    fontSize: 13,
  },

  createAccount: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  textInput2: {
    color: COLORS.oxblood,
    fontWeight: "bold",
  },
});