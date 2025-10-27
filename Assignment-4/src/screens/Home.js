import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    Button,
    FlatList,
    TextInput,
    StyleSheet,
    Alert,
} from "react-native";
import { UserService } from "../services/userService";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [pass_confirm, setPassConfirm] = useState("");

    const userData = {
        name,
        email,
        phone,
        password,
        password_confirmation: pass_confirm,
    };

    useEffect(() => {
        getAllUsers();
    }, []);

    const createUser = async () => {
        if (!name || !email || !phone || !password) {
            return Alert.alert("Error", "All fields are required");
        }
        try {
            setLoading(true);
            const response = await UserService.createUser(userData);
            await AsyncStorage.setItem("auth", response.data.access_token);
            console.log("API Response:", response.data);

            Alert.alert("Success", "User created successfully!");
            setName("");
            setEmail("");
            setPhone("");
            setPassword("");
            setPassConfirm("");
        } catch (err) {
            console.error("Create user failed:", err);
            Alert.alert("Error", "Failed to create user");
        }
    };

    const getAllUsers = async () => {
        try {
            setLoading(true);
            const response = await UserService.getAllUsers();
            setUsers(response.data);
        } catch (err) {
            console.error("Failed to fetch users:", err);
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id) => {
        try {
            await UserService.deleteUser(id);
            getAllUsers();
            Alert.alert("Success", "User deleted successfully!");
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Failed to delete user");
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.header}>Users</Text>

            <TextInput
                style={styles.input}
                placeholder="Name"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
            />
            <TextInput
                style={styles.input}
                placeholder="Phone"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                value={pass_confirm}
                onChangeText={setPassConfirm}
                secureTextEntry
            />
            <Button title="Add User" onPress={createUser} />

            <View style={{ marginBottom: 20 }}>
                <FlatList
                    data={users}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Text style={styles.cardTitle}>{item.name}</Text>
                            <Text>{item.email}</Text>
                            <Text>{item.phone}</Text>
                            <Button title="Delete" onPress={() => deleteUser(item.id)} />
                        </View>
                    )}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        flex: 1,
    },
    header: {
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 20,
    },
    input: {
        borderWidth: 1,
        padding: 8,
        marginVertical: 5,
        borderRadius: 8,
    },
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 5,
    }, card: {
        backgroundColor: "#fff",
        padding: 16,
        marginVertical: 8,
        borderRadius: 12,
        elevation: 5,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 4,
    },
});
