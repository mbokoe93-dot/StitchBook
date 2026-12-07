import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    customTextIn:{
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        minHeight: 56,
        width: "100%",
        borderColor: "grey",
        borderWidth: 1,
        padding: 10,
        borderRadius: 15
    },
    textInput: {
        flex: 1,
        minWidth: 0,
        height: "100%",
        color: "#1C1C1C",
        borderWidth: 0,
        paddingHorizontal: 0,
        paddingVertical: 0
    }
})