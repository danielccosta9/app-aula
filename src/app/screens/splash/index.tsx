import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { styles } from './style';

interface SplashProps {
    onFinish?: () => void;
}

export default function Splash({ onFinish }: SplashProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            if (onFinish) {
                onFinish();
            }
        }, 3000);

        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>App Aula</Text>
            <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
    );
}
