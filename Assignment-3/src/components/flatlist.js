import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FlatListScreen() {
    const [name, setName] = useState('');
    const [colorCode, setColorCode] = useState('');
    const [colors, setColors] = useState([]);

    const handleSave = () => {
        if (!name || !colorCode) {
            Alert.alert("Error", "Please fill in both fields.");
            return;
        }
        const newColor = {
            id: Date.now().toString(),
            name: name,
            color: colorCode,
        };
        setColors([...colors, newColor]);
        setName('');
        setColorCode('');
    };

    const renderItem = ({ item }) => (
        <View style={[styles.colorBox, { backgroundColor: item.color }]}>
            <Text style={styles.colorText}>{item.name}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <TextInput
                placeholder="Enter Name"
                value={name}
                onChangeText={setName}
                style={styles.input}
            />

            <TextInput
                placeholder="Enter Color Code"
                value={colorCode}
                onChangeText={setColorCode}
                style={styles.input}
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>

            <FlatList
                data={colors}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ paddingVertical: 10 }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F8',
        padding: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        backgroundColor: '#FFF',
    },
    saveButton: {
        backgroundColor: '#00BFFF',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    colorBox: {
        padding: 20,
        borderRadius: 8,
        marginBottom: 10,
    },
    colorText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
