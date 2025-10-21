import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function CampDetailsScreen() {
  return (
    <ScrollView style={styles.container}>

      <Image source={require('./img/Nami.jpg')} style={styles.topImage} />

      <View style={styles.card}>
        <Text style={styles.title}>Camp Big Sky Adventure</Text>
        <Text style={styles.location}>Yellowstone National Park, Wyoming</Text>

        <View style={styles.date}>
          <Text style={styles.dateText}>28</Text>
          <Text style={styles.monthText}>June</Text>
        </View>

        <Text style={styles.section}>Description</Text>
        <Text style={styles.description}>
          Explore Yellowstone and beyond! Get your feet wet and your hands dirty, while you explore and read more...
        </Text>

        <Text style={styles.section}>Camp Details</Text>

        <View style={styles.Row}>
          <View style={styles.Column}>
            <Text style={styles.Label}>Period</Text>
            <Text style={styles.Value}>3 Months</Text>
            <Text style={styles.Label}>Inside / Outside</Text>
            <Text style={styles.Value}>Outside</Text>
          </View>

          <View style={styles.Column}>
            <Text style={styles.Label}>Age Group</Text>
            <Text style={styles.Value}>9-12 years old</Text>
            <Text style={styles.Label}>Lunch Provided</Text>
            <Text style={styles.Value}>Yes</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Reservation</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  topImage: {
    width: '100%',
    height: 500,
  },

  card: {
    backgroundColor: '#f3e0e0ff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  location: {
    color: '#555',
    marginTop: 4,
  },

  date: {
    position: 'absolute',
    right: 20,
    top: 20,
    backgroundColor: '#98e661ff',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  dateText: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  monthText: {
    fontSize: 14,
    color: '#333',
  },

  section: {
    marginTop: 20,
    fontWeight: 'bold',
    fontSize: 16,
  },

  description: {
    marginTop: 8,
    color: '#555',
    lineHeight: 20,
  },

  Column: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  Label: {
    color: '#111111ff',
  },

  Value: {
    color: '#26e6c2ff',
    fontWeight: '800',

  },

  button: {
    backgroundColor: '#98e661ff',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 30,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
