
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal } from 'react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleLogin = () => {
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <Text style={styles.subtitle}>
        By signing in you are agreeing {'\n'} 
        our <Text style={styles.link}>Term and privacy policy</Text>
      </Text>

      <View style={styles.tabBox}>
        <Text style={[styles.tab]}>Login</Text>
        <Text style={[styles.tab]}>Register</Text>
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

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>

      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >

        <View style={styles.modalBox}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Login Successful!</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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

  activeTab: {
    color: '#007bff',
    borderBottomWidth: 2,
    borderBottomColor: '#007bff',
  },

  inactiveTab: {
    color: '#aaa',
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

  loginButton: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 10,
  },

  loginButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },

  modalBox: {
    flex: 1,
    backgroundColor: 'rgba(40, 70, 75, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: 250,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },

  modalText: {
    fontSize: 18,
    marginBottom: 20,
  },

  modalButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
