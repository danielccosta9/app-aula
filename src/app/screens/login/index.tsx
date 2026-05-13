import React, { useState } from "react";
import { View, Alert, Text } from "react-native";
import { Link, useRouter } from "expo-router";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import styles from "./style";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    function handleLogin() {
        if (email === "daniel@gmail.com" && password === "123456") {
            Alert.alert("Login", "Login realizado com sucesso!");
            router.push("/screens/home");
        } else {
            Alert.alert("Erro", "Email ou senha incorretos");
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.titulo}>Bem-vindo!</Text>
                    <Text style={styles.subTitulo}>Faça login para acessar sua conta</Text>
                </View>
                <Input placeholder="Email" onChangeText={setEmail} type="email" value={email} />
                <Input placeholder="Password" onChangeText={setPassword} type="password" value={password} />
                <Button titulo="Login" onPress={handleLogin} />
                <Text style={styles.subTitulo}>
                    Não tem uma conta?{" "}
                    <Link href="/screens/cadastro" asChild>
                        <Text style={styles.link}>Cadastre-se</Text>
                    </Link>
                </Text>
            </View>
        </View>
    );
}