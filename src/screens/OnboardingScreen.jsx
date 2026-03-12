// src/screens/OnboardingScreen.jsx
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';

const slides = [
  {
    key: '1',
    title: 'Welcome to A-Market',
    text: 'Find all your daily groceries in one place.',
    backgroundColor: '#59b2ab',
  },
  {
    key: '2',
    title: 'Fast Delivery',
    text: 'Get your items delivered within 30 minutes.',
    backgroundColor: '#febe29',
  },
  {
    key: '3',
    title: 'Start Shopping',
    text: 'Log in or register to get started!',
    backgroundColor: '#22bcb5',
  }
];

const OnboardingScreen = ({ navigation, setHasSeenOnboarding }) => {
  const renderItem = ({ item }) => {
    return (
      <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.text}>{item.text}</Text>
      </View>
    );
  };

  const onDone = () => {
    // Save to storage so it doesn't show again, then update state
    setHasSeenOnboarding(true);
  };

  return (
    <AppIntroSlider 
      renderItem={renderItem} 
      data={slides} 
      onDone={onDone} 
    />
  );
};

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
});

export default OnboardingScreen;