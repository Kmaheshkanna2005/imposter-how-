import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, PanResponder, ScrollView, SafeAreaView } from 'react-native';


export default function WordRevealScreen({ route, navigation }) {
  // ✨ UPDATED: Get imposterIndices (array) instead of imposterIndex
  const { playerCount, playerNames, secretWord, imposterIndices, imposterCount, selectedCategories } = route.params;
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [hasViewedWord, setHasViewedWord] = useState(false);
  const [isCardFlipped, setIsCardFlipped] = useState(false);


  const flipAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;


  // 3D Flip animation
  const flipCard = () => {
    setIsCardFlipped(true);
    Animated.parallel([
      Animated.spring(flipAnim, {
        toValue: 180,
        friction: 8,
        tension: 10,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1.05,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  };


  const unflipCard = () => {
    setIsCardFlipped(false);
    setHasViewedWord(true);
    Animated.parallel([
      Animated.spring(flipAnim, {
        toValue: 0,
        friction: 8,
        tension: 10,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(buttonAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  };


  // Handle press in/out for tap and hold
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        flipCard();
      },
      onPanResponderRelease: () => {
        unflipCard();
      },
      onPanResponderTerminate: () => {
        unflipCard();
      },
    })
  ).current;


  const handleNextPlayer = () => {
  const nextIndex = currentPlayerIndex + 1;
  
  if (nextIndex >= playerCount) {
    // ✨ All players have seen their words, go to first player selection
    navigation.replace('FirstPlayer', {
      playerCount,
      playerNames,
      secretWord,
      imposterIndices,
      imposterCount,
      selectedCategories
    });
  } else {
    // Move to next player
    setCurrentPlayerIndex(nextIndex);
    setHasViewedWord(false);
    flipAnim.setValue(0);
    scaleAnim.setValue(1);
    buttonAnim.setValue(0);
  }
};


  // Interpolations for 3D flip
  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });


  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });


  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 90, 90.01, 180],
    outputRange: [1, 1, 0, 0],
  });


  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 90, 90.01, 180],
    outputRange: [0, 0, 1, 1],
  });


  // ✨ UPDATED: Check if current player is in imposters array
  const isImposter = imposterIndices.includes(currentPlayerIndex);


  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerBox}>
          <Text style={styles.header}>🎴 Word Reveal</Text>
          <Text style={styles.progress}>Player {currentPlayerIndex + 1} of {playerCount}</Text>
        </View>


        <Text style={styles.currentPlayer}>{playerNames[currentPlayerIndex]}</Text>
        <Text style={styles.instruction}>👇 Tap and HOLD the card to see your word</Text>


        <View style={styles.cardContainer}>
          {/* Front of card */}
          <Animated.View
            {...panResponder.panHandlers}
            style={[
              styles.card,
              styles.cardFront,
              {
                opacity: frontOpacity,
                transform: [
                  { rotateY: frontInterpolate },
                  { scale: scaleAnim }
                ],
              },
            ]}
          >
            <Text style={styles.cardIcon}>🎴</Text>
            <Text style={styles.cardText}>TAP & HOLD</Text>
            <Text style={styles.cardSubtext}>to reveal</Text>
          </Animated.View>


          {/* Back of card */}
          <Animated.View
            style={[
              styles.card,
              styles.cardBack,
              isImposter ? styles.cardBackImposter : styles.cardBackNormal,
              {
                opacity: backOpacity,
                transform: [
                  { rotateY: backInterpolate },
                  { scale: scaleAnim }
                ],
              },
            ]}
            pointerEvents="none"
          >
            {isImposter ? (
              <>
                <Text style={styles.imposterIcon}>🎭</Text>
                <Text style={styles.revealText}>YOU ARE</Text>
                <Text style={styles.revealTextBig}>AN IMPOSTER!</Text>
                {/* ✨ NEW: Show how many imposters total */}
                {imposterCount > 1 && (
                  <Text style={styles.imposterHint}>
                    ({imposterCount} imposters in total)
                  </Text>
                )}
              </>
            ) : (
              <>
                <Text style={styles.revealLabel}>Your word is:</Text>
                <Text style={styles.revealTextBig}>{secretWord}</Text>
              </>
            )}
          </Animated.View>
        </View>


        <Text style={styles.hint}>💡 Release to hide the card</Text>


        {hasViewedWord && (
          <Animated.View style={{ opacity: buttonAnim, marginTop: 20, marginBottom: 40 }}>
            <TouchableOpacity 
              style={styles.nextButton}
              onPress={handleNextPlayer}
              activeOpacity={0.8}
            >
              <Text style={styles.nextButtonText}>
                {currentPlayerIndex + 1 < playerCount 
                  ? `Next: ${playerNames[currentPlayerIndex + 1]} →`
                  : 'Start Voting →'}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f0e17',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  headerBox: {
    backgroundColor: '#1a1a2e',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#2e2f3e',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fffffe',
    textAlign: 'center',
    marginBottom: 5,
  },
  progress: {
    fontSize: 14,
    color: '#a7a9be',
    textAlign: 'center',
  },
  currentPlayer: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ff8906',
    marginBottom: 10,
    textAlign: 'center',
  },
  instruction: {
    fontSize: 14,
    color: '#a7a9be',
    marginBottom: 30,
    textAlign: 'center',
  },
  cardContainer: {
    width: '100%',
    height: 380,
    marginBottom: 20,
    alignSelf: 'center',
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backfaceVisibility: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  cardFront: {
    backgroundColor: '#1a1a2e',
    borderWidth: 3,
    borderColor: '#ff8906',
  },
  cardBack: {
    borderWidth: 3,
  },
  cardBackNormal: {
    backgroundColor: '#7f5af0',
    borderColor: '#7f5af0',
  },
  cardBackImposter: {
    backgroundColor: '#e53170',
    borderColor: '#e53170',
  },
  cardIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  cardText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fffffe',
    marginBottom: 5,
  },
  cardSubtext: {
    fontSize: 16,
    color: '#a7a9be',
  },
  imposterIcon: {
    fontSize: 100,
    marginBottom: 20,
  },
  revealLabel: {
    fontSize: 18,
    color: '#fffffe',
    marginBottom: 15,
  },
  revealText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fffffe',
    textAlign: 'center',
  },
  revealTextBig: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fffffe',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  // ✨ NEW: Style for imposter hint
  imposterHint: {
    fontSize: 14,
    color: '#fffffe',
    marginTop: 15,
    fontStyle: 'italic',
    opacity: 0.8,
  },
  hint: {
    fontSize: 12,
    color: '#a7a9be',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  nextButton: {
    backgroundColor: '#ff8906',
    paddingVertical: 18,
    paddingHorizontal: 50,
    borderRadius: 30,
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  nextButtonText: {
    color: '#fffffe',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
