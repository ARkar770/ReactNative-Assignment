import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import SuccessModal from './src/component/Modal';
import Button from './src/component/Button';

export default function App() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [modalVisible, setModalVisible] = useState(false);

    const handleLogin = () => {
        if (!email && !password) {
            Alert.alert("Error", "Please enter email and password.");
        } else if (email && password) {
            setModalVisible(true);
        } else if (!email && password) {
            Alert.alert("Error", "Please enter your email.");
        } else if (email && !password) {
            Alert.alert("Error", "Please enter your password.");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <Text style={styles.subtitle}>
                By signing in you are agreeing {'\n'}
                our <Text style={styles.link}>Term and privacy policy</Text>
            </Text>

            <View style={styles.tabBox}>
                <TouchableOpacity>
                    <Text style={styles.tab}>Login</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={styles.tab}>Register</Text>
                </TouchableOpacity>
            </View>

            <TextInput
                style={styles.input}
                placeholder="Email Address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity>
                <Text style={styles.forgotText}>Forget password</Text>
            </TouchableOpacity>

            <Button onPress={handleLogin} />

            <SuccessModal visible={modalVisible} onClose={() => setModalVisible(false)} />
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
    subtitle: {
        textAlign: 'center',
        marginTop: 10,
        color: '#555',
    },
    link: {
        color: '#007bff',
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
    forgotText: {
        alignSelf: 'flex-end',
        color: '#007bff',
        marginVertical: 8,
    },
});
