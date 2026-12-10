import { COLORS } from "@/shared/themes/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    safeArea:{
        flex: 1,
        padding: 10,
        backgroundColor: COLORS.warmIvory
    },

    scrollView: {
        flexGrow: 1,
        gap: 20
    },

    scrollContainer: {
        flex: 1
    },

    logoSession:{
        flexDirection: "row",
        alignItems: "center",
        
        
    },

    pencilContainer:{

        height: 60,
        width: 60,
        backgroundColor: COLORS.atelierCresent,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center"
    },

    logoControl:{

        paddingHorizontal: 40
    },
    loginIconCircle:{
        height: 40,
        width: 40,
        borderRadius: 25,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
        borderColor: COLORS.sage,
        backgroundColor: COLORS.atelierCream
    },

    atText: {
        letterSpacing: 4,
        color: COLORS.oxblood,
        fontWeight: "700"
    },

    boldText:{
        fontSize: 39,
        fontWeight: "bold"
    },

    clientText:{
        letterSpacing: 1
    },
    textInputSession:{
        gap: 20
    },
    textInputArea:{
        gap: 10
    },

    textInput:{
        fontWeight: "bold"
    },

    checkBoxArea:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    forgotText:{
        fontWeight: "bold",
        color: COLORS.oxblood
    },
    errorText: {
        color: "#B42318",
        fontSize: 13,
    },
    successText: {
        color: "#26734D",
        fontSize: 13,
    },

    createAccount: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },

    stitchText: {
        color: "grey",

       
    },
    createText: {
        color: COLORS.oxblood,
        fontWeight: "700",
    },

})
