import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { categories } from '../data/categories';


export default function GameScreen({ route, navigation }) {
  // ✨ UPDATED: Get imposterCount from route params
  const { playerCount, playerNames, selectedCategories, imposterCount } = route.params;


  useEffect(() => {
    // Generate game data
    const selectedCategoryIds = selectedCategories || [1, 2, 3];
    const selectedCats = categories.filter(cat => selectedCategoryIds.includes(cat.id));
    const randomCategory = selectedCats[Math.floor(Math.random() * selectedCats.length)];
    const randomWord = randomCategory.words[Math.floor(Math.random() * randomCategory.words.length)];
    
    // ✨ NEW: Select multiple random imposters
    const imposterIndices = [];
    const availableIndices = Array.from({ length: playerCount }, (_, i) => i);
    
    // Randomly select imposters
    for (let i = 0; i < imposterCount; i++) {
      const randomIndex = Math.floor(Math.random() * availableIndices.length);
      imposterIndices.push(availableIndices[randomIndex]);
      availableIndices.splice(randomIndex, 1); // Remove selected index
    }


    // Navigate to WordReveal screen
    setTimeout(() => {
      navigation.replace('WordReveal', {
        playerCount,
        playerNames,
        secretWord: randomWord,
        imposterIndices, // ✨ CHANGED: Pass array of imposters instead of single index
        imposterCount, // ✨ NEW: Pass imposter count
        selectedCategories
      });
    }, 1000);
  }, []);


  return (
    <View style={styles.container}>
      <View style={styles.loadingBox}>
        <Text style={styles.loadingIcon}>🎲</Text>
        <Text style={styles.loadingText}>Preparing Game...</Text>
        <ActivityIndicator size="large" color="#ff8906" style={styles.spinner} />
        <Text style={styles.loadingSubtext}>
          Selecting random word & {imposterCount} imposter{imposterCount > 1 ? 's' : ''}
        </Text>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0e17',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingBox: {
    backgroundColor: '#1a1a2e',
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2e2f3e',
  },
  loadingIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  loadingText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fffffe',
    marginBottom: 20,
  },
  spinner: {
    marginBottom: 15,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#a7a9be',
    fontStyle: 'italic',
  },
});
