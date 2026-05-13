import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5",
    },
    navbar: {
        height: 70,
        backgroundColor: "#0000FF",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 20,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    navbarText: {
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "bold",
    },
    content: {
        padding: 20,
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#333",
    },
    table: {
        width: "100%",
        maxWidth: 600,
        backgroundColor: "#FFFFFF",
        borderRadius: 8,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#E0E0E0",
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    tableHeader: {
        flexDirection: "row",
        backgroundColor: "#0000FF",
        paddingVertical: 12,
        paddingHorizontal: 10,
    },
    tableHeaderText: {
        color: "#FFFFFF",
        fontWeight: "bold",
        fontSize: 16,
    },
    tableRow: {
        flexDirection: "row",
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#E0E0E0",
    },
    tableRowEven: {
        backgroundColor: "#FFFFFF",
    },
    tableRowOdd: {
        backgroundColor: "#F9F9F9",
    },
    tableCell: {
        fontSize: 14,
        color: "#333",
    },
    col1: {
        flex: 1,
        textAlign: "center",
    },
    col2: {
        flex: 3,
    },
    col3: {
        flex: 2,
    },
    footer: {
        height: 50,
        backgroundColor: "#333333",
        justifyContent: "center",
        alignItems: "center",
    },
    footerText: {
        color: "#FFFFFF",
        fontSize: 14,
    },
});

export default styles;
