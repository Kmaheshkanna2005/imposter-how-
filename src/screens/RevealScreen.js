import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';


export default function RevealScreen({ route, navigation }) {
  // ✨ UPDATED: Get imposterNames (array) instead of imposterName
  const { imposterNames, secretWord, winner, playerCount, selectedCategories, playerNames, imposterCount } = route.params;
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;


  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);


  const playAgain = () => {
    navigation.navigate('Game', { 
      playerCount, 
      selectedCategories,
      playerNames 
    });
  };


  const newGame = () => {
    navigation.navigate('PlayerSetup', { selectedCategories });
  };


  const goHome = () => {
    navigation.navigate('Home');
  };


  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
        <Text style={styles.header}>🎭 GAME OVER 🎭</Text>
      </Animated.View>


      <Animated.View 
        style={[
          styles.resultContainer,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <View style={styles.revealBox}>
          {/* ✨ UPDATED: Show singular/plural based on imposter count */}
          <Text style={styles.label}>
            The Imposter{imposterCount > 1 ? 's were' : ' was'}:
          </Text>
          <View style={styles.nameBox}>
            {/* ✨ NEW: Show all imposter names */}
            {imposterNames.map((name, index) => (
              <Text key={index} style={styles.imposterName}>
                {name}{index < imposterNames.length - 1 ? ' & ' : ''}
              </Text>
            ))}
          </View>
        </View>


        <View style={styles.revealBox}>
          <Text style={styles.label}>The Secret Word was:</Text>
          <View style={styles.wordBoxReveal}>
            <Text style={styles.secretWord}>{secretWord}</Text>
          </View>
        </View>


        {winner === 'players' ? (
          <View style={styles.winnerBox}>
            <Text style={styles.winnerText}>🎉 PLAYERS WIN! 🎉</Text>
            <Text style={styles.winDescription}>
              You caught the imposter{imposterCount > 1 ? 's' : ''}!
            </Text>
          </View>
        ) : (
          <View style={styles.winnerBox}>
            <Text style={styles.winnerTextImposter}>🎭 IMPOSTER{imposterCount > 1 ? 'S' : ''} WIN{imposterCount === 1 ? 'S' : ''}! 🎭</Text>
            <Text style={styles.winDescription}>
              The imposter{imposterCount > 1 ? 's' : ''} fooled everyone!
            </Text>
          </View>
        )}
      </Animated.View>


      <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
        <TouchableOpacity 
          style={styles.playAgainButton} 
          onPress={playAgain}
          activeOpacity={0.8}
        >
          <Text style={styles.playAgainText}>🔄 New Round (Same Players)</Text>
        </TouchableOpacity>


        <TouchableOpacity 
          style={styles.newGameButton} 
          onPress={newGame}
          activeOpacity={0.8}
        >
          <Text style={styles.newGameText}>🎮 New Game (Change Players)</Text>
        </TouchableOpacity>


        <TouchableOpacity 
          style={styles.homeButton} 
          onPress={goHome}
          activeOpacity={0.8}
        >
          <Text style={styles.homeButtonText}>🏠 Home</Text>
        </TouchableOpacity>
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
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fffffe',
    marginBottom: 30,
    textAlign: 'center',
  },
  resultContainer: {
    backgroundColor: '#1a1a2e',
    padding: 25,
    borderRadius: 20,
    width: '100%',
    marginBottom: 30,
    borderWidth: 3,
    borderColor: '#ff8906',
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  revealBox: {
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: '#a7a9be',
    marginBottom: 10,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  nameBox: {
    backgroundColor: '#2e2f3e',
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e53170',
    // ✨ NEW: Wrap names if multiple
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  imposterName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e53170',
    textAlign: 'center',
  },
  wordBoxReveal: {
    backgroundColor: '#2e2f3e',
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#7f5af0',
  },
  secretWord: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7f5af0',
    textAlign: 'center',
  },
  winnerBox: {
    backgroundColor: '#2e2f3e',
    padding: 20,
    borderRadius: 12,
    marginTop: 10,
  },
  winnerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7f5af0',
    textAlign: 'center',
    marginBottom: 8,
  },
  winnerTextImposter: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e53170',
    textAlign: 'center',
    marginBottom: 8,
  },
  winDescription: {
    fontSize: 14,
    color: '#a7a9be',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  playAgainButton: {
    backgroundColor: '#ff8906',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 12,
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  playAgainText: {
    color: '#fffffe',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  newGameButton: {
    backgroundColor: '#7f5af0',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 12,
    shadowColor: '#7f5af0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  newGameText: {
    color: '#fffffe',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  homeButton: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: '#2e2f3e',
    borderRadius: 30,
  },
  homeButtonText: {
    color: '#a7a9be',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
