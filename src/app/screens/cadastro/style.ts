import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0000FF",
        paddingHorizontal: 20,
    },
    card: {
        width: "100%",
        maxWidth: 400,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 24,
        gap: 20,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    header: {
        alignItems: "center",
        marginBottom: 10,
    },
    titulo: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#000",
        marginBottom: 8,
    },
    subTitulo: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        maxWidth: 300,
    },
    link: {
        fontSize: 16,
        color: "#0000FF",
        fontWeight: "bold",
        textDecorationLine: "underline",
    },
});

export default styles;