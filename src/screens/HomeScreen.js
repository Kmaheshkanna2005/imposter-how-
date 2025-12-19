import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

export default function HomeScreen({ navigation, route }) {
  const [selectedCategories, setSelectedCategories] = React.useState([1, 2, 3]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  // Update selected categories when coming back from CategoryScreen
  React.useEffect(() => {
    if (route.params?.selectedCategories) {
      setSelectedCategories(route.params.selectedCategories);
    }
  }, [route.params?.selectedCategories]);

  useEffect(() => {
    // Fade in and scale animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
        <Text style={styles.title}>🎭</Text>
        <Text style={styles.titleText}>Imposter Who?</Text>
        <Text style={styles.subtitle}>Find the liar among your friends!</Text>
      </Animated.View>
      
      <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('PlayerSetup', { selectedCategories })}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>🎮 Start Game</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.buttonSecondary}
          onPress={() => navigation.navigate('Category')}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonTextSecondary}>📋 Select Categories</Text>
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>✓ {selectedCategories.length} categories selected</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0e17',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 80,
    textAlign: 'center',
    marginBottom: 10,
  },
  titleText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fffffe',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#a7a9be',
    marginBottom: 60,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#ff8906',
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 20,
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonText: {
    color: '#fffffe',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#ff8906',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 20,
  },
  buttonTextSecondary: {
    color: '#ff8906',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  infoContainer: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2e2f3e',
  },
  infoText: {
    color: '#a7a9be',
    fontSize: 14,
    textAlign: 'center',
  },
});
