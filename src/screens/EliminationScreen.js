import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, Animated, SafeAreaView } from 'react-native';


export default function EliminationScreen({ route, navigation }) {
  // ✨ UPDATED: Get imposterIndices (array) instead of imposterIndex
  const { playerCount, playerNames, secretWord, imposterIndices, imposterCount, selectedCategories } = route.params;
  const [activePlayers, setActivePlayers] = useState(
    Array.from({ length: playerCount }, (_, i) => i)
  );
  // ✨ NEW: Track remaining imposters
  const [remainingImposters, setRemainingImposters] = useState([...imposterIndices]);


  const fadeAnim = useRef(new Animated.Value(0)).current;


  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);


  const eliminatePlayer = (playerIndex) => {
    // ✨ UPDATED: Check if eliminated player is an imposter
    if (imposterIndices.includes(playerIndex)) {
      // Remove from remaining imposters
      const newRemainingImposters = remainingImposters.filter(i => i !== playerIndex);
      setRemainingImposters(newRemainingImposters);
      
      // Remove from active players
      const remainingPlayers = activePlayers.filter(p => p !== playerIndex);
      setActivePlayers(remainingPlayers);
      
      // ✨ NEW: Check if all imposters are eliminated
      if (newRemainingImposters.length === 0) {
        // Players win!
        Alert.alert(
          '🎉 Players Win!', 
          `${playerNames[playerIndex]} was ${imposterCount > 1 ? 'an' : 'the'} imposter! All imposters eliminated!`,
          [{
            text: 'Show Results',
            onPress: () => {
              navigation.navigate('Reveal', {
                imposterNames: imposterIndices.map(i => playerNames[i]), // ✨ Pass all imposter names
                secretWord: secretWord,
                winner: 'players',
                playerCount: playerCount,
                selectedCategories: selectedCategories,
                playerNames: playerNames,
                imposterCount: imposterCount
              });
            }
          }]
        );
      } else {
        // Still more imposters remaining
        Alert.alert(
          '✅ Correct!', 
          `${playerNames[playerIndex]} was an imposter! But ${newRemainingImposters.length} more remain${newRemainingImposters.length === 1 ? 's' : ''}. Keep playing!`
        );
      }
    } else {
      // Wrong guess - innocent player eliminated
      const remainingPlayers = activePlayers.filter(p => p !== playerIndex);
      
      // ✨ UPDATED: Check win condition (only imposters left OR more imposters than innocents)
      const remainingInnocents = remainingPlayers.filter(p => !remainingImposters.includes(p));
      
      if (remainingInnocents.length === 0 || remainingImposters.length >= remainingInnocents.length) {
        // Imposters win!
        Alert.alert(
          '😱 Imposters Win!', 
          `${playerNames[playerIndex]} was innocent! The imposter${imposterCount > 1 ? 's' : ''} survive!`,
          [{
            text: 'Show Results',
            onPress: () => {
              navigation.navigate('Reveal', {
                imposterNames: imposterIndices.map(i => playerNames[i]), // ✨ Pass all imposter names
                secretWord: secretWord,
                winner: 'imposter',
                playerCount: playerCount,
                selectedCategories: selectedCategories,
                playerNames: playerNames,
                imposterCount: imposterCount
              });
            }
          }]
        );
      } else {
        Alert.alert('❌ Wrong!', `${playerNames[playerIndex]} was NOT an imposter. Continue playing!`);
        setActivePlayers(remainingPlayers);
      }
    }
  };


  const imposterWins = () => {
    navigation.navigate('Reveal', {
      imposterNames: imposterIndices.map(i => playerNames[i]), // ✨ Pass all imposter names
      secretWord: secretWord,
      winner: 'imposter',
      playerCount: playerCount,
      selectedCategories: selectedCategories,
      playerNames: playerNames,
      imposterCount: imposterCount
    });
  };


  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
          <View style={styles.headerBox}>
            <Text style={styles.header}>🗳️ ELIMINATION PHASE</Text>
            <Text style={styles.subheader}>
              Discuss and vote out the imposter{imposterCount > 1 ? 's' : ''}!
            </Text>
            <View style={styles.badgeContainer}>
              <View style={styles.counterBadge}>
                <Text style={styles.counterText}>{activePlayers.length} players remaining</Text>
              </View>
              {/* ✨ NEW: Show remaining imposters count */}
              <View style={[styles.counterBadge, styles.imposterBadge]}>
                <Text style={styles.counterText}>{remainingImposters.length} imposter{remainingImposters.length > 1 ? 's' : ''} left</Text>
              </View>
            </View>
          </View>


          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>💬 Discussion Time</Text>
            </View>
            <Text style={styles.sectionDescription}>
              Everyone gives one-word clues about the secret word. The imposter{imposterCount > 1 ? 's' : ''} must blend in!
            </Text>
          </View>


          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>❌ Vote to Eliminate</Text>
            </View>
            <View style={styles.voteListContainer}>
              {activePlayers.map((playerIndex) => (
                <TouchableOpacity
                  key={`vote-${playerIndex}`}
                  style={styles.voteButton}
                  onPress={() => eliminatePlayer(playerIndex)}
                  activeOpacity={0.8}
                >
                  <View style={styles.voteButtonContent}>
                    <Text style={styles.playerIcon}>👤</Text>
                    <Text style={styles.voteButtonText}>{playerNames[playerIndex]}</Text>
                  </View>
                  <Text style={styles.eliminateIcon}>✖</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>


          <View style={styles.divider} />


          <TouchableOpacity 
            style={styles.imposterWinButton} 
            onPress={imposterWins}
            activeOpacity={0.8}
          >
            <Text style={styles.imposterWinIcon}>🎯</Text>
            <Text style={styles.imposterWinText}>
              Imposter{imposterCount > 1 ? 's' : ''} Guessed the Word
            </Text>
          </TouchableOpacity>
        </Animated.View>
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
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
    borderWidth: 2,
    borderColor: '#2e2f3e',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fffffe',
    textAlign: 'center',
    marginBottom: 8,
  },
  subheader: {
    fontSize: 14,
    color: '#a7a9be',
    textAlign: 'center',
    marginBottom: 15,
  },
  // ✨ NEW: Container for badges
  badgeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  counterBadge: {
    backgroundColor: '#ff8906',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  // ✨ NEW: Style for imposter badge
  imposterBadge: {
    backgroundColor: '#e53170',
  },
  counterText: {
    color: '#fffffe',
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    backgroundColor: '#1a1a2e',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#ff8906',
  },
  sectionTitle: {
    fontSize: 18,
    color: '#fffffe',
    fontWeight: 'bold',
  },
  sectionDescription: {
    fontSize: 13,
    color: '#a7a9be',
    lineHeight: 20,
    paddingHorizontal: 5,
  },
  voteListContainer: {
    width: '100%',
  },
  voteButton: {
    backgroundColor: '#1a1a2e',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e53170',
    shadowColor: '#e53170',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  voteButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  voteButtonText: {
    color: '#fffffe',
    fontSize: 16,
    fontWeight: '600',
  },
  eliminateIcon: {
    color: '#e53170',
    fontSize: 24,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#2e2f3e',
    marginVertical: 20,
  },
  imposterWinButton: {
    backgroundColor: '#7f5af0',
    padding: 18,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#7f5af0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 2,
    borderColor: '#7f5af0',
    marginBottom: 20,
  },
  imposterWinIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  imposterWinText: {
    color: '#fffffe',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
