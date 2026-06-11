import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    styleText: {
        fontSize: 40,
        fontWeight: "bold",
        marginTop: 10,
        textTransform: "capitalize",
        padding: 10
    },

    styleImage: {
        width: 200,
        height: 200,
    },

    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#e7b7b7",
        marginTop: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: "#000",
    }
})