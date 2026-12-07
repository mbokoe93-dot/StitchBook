import { COLORS } from "@/shared/themes/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.atelierCresent,
    },

    ScrollView: {
        flex: 1,
    },

    logoSession: {
        justifyContent: "space-between",
        flexDirection: "row",
        alignItems: "center",
        padding: 10
    },

    logoArea: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },

    logo: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.oxblood,
        justifyContent: "center",
        alignItems: "center",
        
    },

    logoText: {
        fontSize: 20,
        fontWeight: "bold",
    },

    opaText: {
        color: COLORS.sage,
    },

    onboardingImage: {
        height: 300,
        width: 300,

    },

    bigCircleArea: {
        justifyContent: "center",
        alignItems: "center",
        marginTop: 50,
    },

    getStartedArea: {
        height: 400,
        width: "100%",
        backgroundColor: COLORS.warmIvory,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        paddingVertical: 25,
        paddingHorizontal: 15,
        gap: 15,
    },

    getControl: {

    },

    getstartedTitle: {
        color: COLORS.deeoBurgundy,
        letterSpacing: 2,
    },

    getstartedText: {
        fontWeight: "bold",
        fontSize: 25,
                letterSpacing: 2,
    },

    getstartedContext: {
    },

})