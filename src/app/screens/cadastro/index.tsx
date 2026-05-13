import React, { useState } from "react";
import { View, Alert, Text } from "react-native";
import { Link } from "expo-router";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import styles from "./style";

export default function Cadastro() {
    const [nome, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleCadastro() {
        Alert.alert("Cadastro", "Cadastro realizado com sucesso!");
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.titulo}>Crie Sua Conta!</Text>
                    <Text style={styles.subTitulo}>Preencha os campos abaixo</Text>
                </View>
                <Input placeholder="Nome" onChangeText={setName} type="text" value={nome} />
                <Input placeholder="Email" onChangeText={setEmail} type="email" value={email} />
                <Input placeholder="Password" onChangeText={setPassword} type="password" value={password} />
                <Button titulo="Cadastrar" onPress={handleCadastro} />
                <Text style={styles.subTitulo}>
                    Já tem conta?{" "}
                    <Link href="/screens/login" asChild>
                        <Text style={styles.link}>Entrar</Text>
                    </Link>
                </Text>
            </View>
        </View>
    );
}