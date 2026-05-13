import React from "react";
import { TextInput, View, StyleSheet } from "react-native";

type InputProps = {
    placeholder: string;
    onChangeText: (text: string) => void;
    type?: "text" | "password" | "email" | "numero";
    value?: string;
}

export function Input({
    placeholder,
    onChangeText,
    type = "text",
    value
}: InputProps) {
    return (
        <View style={styles.container}>
            <TextInput
                placeholder={placeholder}
                onChangeText={onChangeText}
                secureTextEntry={type === "password"}
                value={value}
                keyboardType={
                    type === "email"
                        ? "email-address"
                        : type === "numero"
                            ? "numeric"
                            : "default"
                }
                style={styles.input}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
    },

    input: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#007AFF",
        fontSize: 16,
        color: "#000",
    },
});