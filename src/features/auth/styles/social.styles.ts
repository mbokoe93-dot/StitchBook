import { StyleSheet } from "react-native";
import { COLORS } from "@/shared/themes/colors";

export const styles = StyleSheet.create({
    
    socialButton: {
        height: 70,
        width: "100%",
        backgroundColor: COLORS.warmIvory,
        borderWidth: 1,
        borderColor: COLORS.sage,
        borderRadius: 25,
    },

    googleArea: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        paddingTop: 24,
        gap: 15,
    },

    googleText: {
        fontWeight: "bold"
    },
})