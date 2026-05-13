import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

type ButtonProps = {
    titulo: string;
    onPress: () => void;
}

export function Button({ titulo, onPress }: ButtonProps) {
    return (
        <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.titulo}>{titulo}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#007AFF",
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: "center",
        width: "80%",
    },
    titulo: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#FFFFFF",
    },
});

