import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

export default function FirstPlayerScreen({ route, navigation }) {
  const { playerCount, playerNames, secretWord, imposterIndices, imposterCount, selectedCategories } = route.params;
  
  const [randomPlayer, setRandomPlayer] = useState('');
  const [showPlayer, setShowPlayer] = useState(false);
  
  const spinAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Show random names for 2 seconds
    let count = 0;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * playerCount);
      setRandomPlayer(playerNames[randomIndex]);
      count++;
      
      if (count >= 20) { // After 2 seconds
        clearInterval(interval);
        // Select final random player
        const finalIndex = Math.floor(Math.random() * playerCount);
        setRandomPlayer(playerNames[finalIndex]);
        setShowPlayer(true);
        
        // Show reveal animation
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 6,
            useNativeDriver: true,
          }),
        ]).start();
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const handleContinue = () => {
    navigation.replace('Elimination', {
      playerCount,
      playerNames,
      secretWord,
      imposterIndices,
      imposterCount,
      selectedCategories
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBox}>
        <Text style={styles.header}>🎲 WHO STARTS?</Text>
        <Text style={styles.subheader}>Randomly selecting first player...</Text>
      </View>

      <View style={styles.randomBox}>
        <Text style={styles.diceIcon}>{showPlayer ? '✨' : '🎲'}</Text>
        
        <View style={styles.playerNameContainer}>
          <Text style={[styles.randomizingText, showPlayer && styles.finalPlayerText]}>
            {randomPlayer}
          </Text>
        </View>

        {showPlayer && (
          <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
            <View style={styles.startBadge}>
              <Text style={styles.startText}>STARTS FIRST! 🎮</Text>
            </View>
          </Animated.View>
        )}
      </View>

      {showPlayer && (
        <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
          <Text style={styles.instruction}>
            {randomPlayer} will give the first clue!
          </Text>
          
          <TouchableOpacity 
            style={styles.continueButton} 
            onPress={handleContinue}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Start Discussion →</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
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
  headerBox: {
    backgroundColor: '#1a1a2e',
    padding: 20,
    borderRadius: 15,
    marginBottom: 40,
    borderWidth: 2,
    borderColor: '#2e2f3e',
    width: '100%',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fffffe',
    textAlign: 'center',
    marginBottom: 5,
  },
  subheader: {
    fontSize: 14,
    color: '#a7a9be',
    textAlign: 'center',
  },
  randomBox: {
    backgroundColor: '#1a1a2e',
    padding: 50,
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 3,
    borderColor: '#ff8906',
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 12,
  },
  diceIcon: {
    fontSize: 100,
    marginBottom: 30,
  },
  playerNameContainer: {
    minHeight: 60,
    justifyContent: 'center',
    marginBottom: 20,
  },
  randomizingText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#a7a9be',
    textAlign: 'center',
  },
  finalPlayerText: {
    fontSize: 42,
    color: '#ff8906',
  },
  startBadge: {
    backgroundColor: '#ff8906',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 30,
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  startText: {
    color: '#fffffe',
    fontSize: 18,
    fontWeight: 'bold',
  },
  instruction: {
    fontSize: 16,
    color: '#a7a9be',
    textAlign: 'center',
    marginBottom: 25,
    fontStyle: 'italic',
  },
  continueButton: {
    backgroundColor: '#7f5af0',
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 30,
    shadowColor: '#7f5af0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
    width: '100%',
  },
  continueButtonText: {
    color: '#fffffe',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
