import React, { useEffect, useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { AuthService } from "../services/authService";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login({ navigation }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            return Alert.alert("Error", "Email and password are required");
        }
        try {
            setLoading(true);
            const response = await AuthService.login({ email, password });
            await AsyncStorage.setItem("auth", response.data.access_token);
            Alert.alert("Login Successful", "Welcome My Page!");
            navigation.replace("Home");

            setEmail("");
            setPassword("");

        } catch (error) {
            if (error?.response?.status === 401) {
                Alert.alert("Login Failed", "Email or password do not match");
            }
            else if (error?.response?.data?.message) {
                Alert.alert("Login Failed", error.response.data.message);
            }
            else {
                Alert.alert("Login Failed", "Something went wrong. Please try again.");
            }
            console.error("Login error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <Button title="Login" onPress={handleLogin} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
    },
    title: {
        fontSize: 24,
        textAlign: "center",
        marginBottom: 20
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
    },
    link: {
        textAlign: "center",
        color: "blue",
        marginTop: 10
    },
});
