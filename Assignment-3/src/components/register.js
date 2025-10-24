import React, { act, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Button from './commonButton';

export default function Register({ route }) {
    const [userData, setUserData] = useState({
        name: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const { activeTab } = route.params || {};
    const navigation = useNavigation();

    const handleRegister = () => {
        if (!userData.name || !userData.phone || !userData.email || !userData.password || !userData.confirmPassword) {
            Alert.alert("Error", "Please fill in all fields.");
        } else if (userData.password !== userData.confirmPassword) {
            Alert.alert("Error", "Passwords do not match.");
        } else {
            navigation.navigate('Login', { userData });
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register</Text>

            <View style={styles.tabBox}>
                <TouchableOpacity onPress={() => { navigation.navigate('Login', { activeTab }) }}>
                    <Text>
                        Login
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={[styles.tab, activeTab === 'Register' && styles.activeTab]}>
                        Register
                    </Text>
                </TouchableOpacity>
            </View>

            <TextInput style={styles.input} placeholder="Name" value={userData.name} onChangeText={(text) => setUserData({ ...userData, name: text })} />
            <TextInput style={styles.input} placeholder="Phone Number" value={userData.phone} onChangeText={(text) => setUserData({ ...userData, phone: text })} keyboardType="phone-pad" />
            <TextInput style={styles.input} placeholder="Email Address" value={userData.email} onChangeText={(text) => setUserData({ ...userData, email: text })} keyboardType="email-address" />
            <TextInput style={styles.input} placeholder="Password" value={userData.password} onChangeText={(text) => setUserData({ ...userData, password: text })} secureTextEntry />
            <TextInput style={styles.input} placeholder="Confirm Password" value={userData.confirmPassword} onChangeText={(text) => setUserData({ ...userData, confirmPassword: text })} secureTextEntry />

            <Button title="Register" onPress={handleRegister} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 25,
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '500',
        textAlign: 'center',
    },
    tabBox: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginVertical: 20,
    },
    tab: {
        fontSize: 16,
        marginHorizontal: 20,
        paddingBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 8,
        padding: 12,
        marginVertical: 8,
        backgroundColor: '#f5f5f5',
    },
    activeTab: {
        color: '#007bff',
        fontWeight: '500',
    },
});
