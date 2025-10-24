import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SuccessModal from './src/components/commonModal';
import Button from './src/components/commonButton';
import Register from './src/components/register';
import FlatListScreen from './src/components/flatlist';

const Stack = createNativeStackNavigator();

function Login({ navigation, route }) {
    const { userData } = route.params || {};
    const [email, setEmail] = useState(userData?.email || '');
    const [password, setPassword] = useState(userData?.password || '');
    const [modalVisible, setModalVisible] = useState(false);

    const [activeTab, setActiveTab] = useState('Login');

    const handleLogin = () => {
        if (email && password) {
            if (email === userData.email && password === userData.password) {
                setModalVisible(true);
            } else if (email !== userData.email) {
                Alert.alert("Error", "Email not registered.");
            } else if (password !== userData.password) {
                Alert.alert("Error", "Incorrect password.");
            } else if (!email && !password) {
                Alert.alert("Error", "Please enter email and password.");
            }
        }
    };

    const handleOk = () => {
        setModalVisible(false);
        navigation.navigate("FlatList");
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
                    <Text style={[styles.tab, activeTab === 'Login' && styles.activeTab]}>
                        Login
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { navigation.navigate("Register", { activeTab: 'Register' }); }}>
                    <Text>
                        Register
                    </Text>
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

            <Button title="Login" onPress={handleLogin} />

            <SuccessModal message="Login Successful!" visible={modalVisible} onClose={handleOk} />
        </View>
    );
}

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
                <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} />
                <Stack.Screen name="FlatList" component={FlatListScreen} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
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
    activeTab: {
        color: '#007bff',
        fontWeight: '500',
    },
});
