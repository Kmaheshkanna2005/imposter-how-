import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView, Alert, Animated } from 'react-native';


export default function PlayerSetupScreen({ navigation, route }) {
  const [playerCount, setPlayerCount] = useState(5);
  const [playerNames, setPlayerNames] = useState(['', '', '', '', '']);
  const [useCustomNames, setUseCustomNames] = useState(false);
  
  // ✨ NEW: Imposter count state
  const [imposterCount, setImposterCount] = useState(1);
  const [availableImposterOptions, setAvailableImposterOptions] = useState([1, 2]);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;


  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  // ✨ NEW: Update imposter options when player count changes
  useEffect(() => {
    const options = getImposterOptions(playerCount);
    setAvailableImposterOptions(options);
    // Reset to first valid option if current selection is invalid
    if (!options.includes(imposterCount)) {
      setImposterCount(options[0]);
    }
  }, [playerCount]);

  // ✨ NEW: Function to get available imposter options
  const getImposterOptions = (players) => {
    if (players <= 3) {
      return [1]; // User can choose 1 or 2
    }
    else if (players <= 6) {
      return [1, 2]; // User can choose 1, 2, or 3
    } 
     else if (players <= 9) {
      return [1, 2, 3]; // User can choose 1, 2, or 3
    } else if (players <= 12) {
      return [1, 2, 3, 4]; // User can choose 1, 2, 3, or 4
    } else {
      // For 13+ players, allow up to floor(players/3)
      const max = Math.floor(players / 3);
      return Array.from({ length: max }, (_, i) => i + 1);
    }
  };


  const updatePlayerCount = (newCount) => {
    setPlayerCount(newCount);
    // Resize playerNames array
    const newNames = [...playerNames];
    while (newNames.length < newCount) {
      newNames.push('');
    }
    setPlayerNames(newNames.slice(0, newCount));
  };


  const updatePlayerName = (index, name) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };


  const handleStartGame = () => {
    if (playerCount < 3) {
      Alert.alert('Error', 'You need at least 3 players to play!');
      return;
    }


    // Prepare player names
    const finalNames = useCustomNames 
      ? playerNames.map((name, i) => name.trim() || `Player ${i + 1}`)
      : Array.from({ length: playerCount }, (_, i) => `Player ${i + 1}`);


    const selectedCategories = route.params?.selectedCategories || [1, 2, 3];
    
    // ✨ UPDATED: Pass imposterCount to next screen
    navigation.navigate('Game', { 
      playerCount, 
      selectedCategories,
      playerNames: finalNames,
      imposterCount // Pass selected imposter count
    });
  };


  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Animated.View style={{ opacity: fadeAnim, width: '100%', alignItems: 'center' }}>
        <View style={styles.headerBox}>
          <Text style={styles.header}>👥 PLAYER SETUP</Text>
          <Text style={styles.subheader}>How many players are joining?</Text>
        </View>


        <View style={styles.counterBox}>
          <TouchableOpacity 
            style={styles.counterButton}
            onPress={() => updatePlayerCount(Math.max(3, playerCount - 1))}
            activeOpacity={0.8}
          >
            <Text style={styles.counterButtonText}>−</Text>
          </TouchableOpacity>


          <View style={styles.countDisplay}>
            <Text style={styles.playerCount}>{playerCount}</Text>
            <Text style={styles.playersLabel}>players</Text>
          </View>


          <TouchableOpacity 
            style={styles.counterButton}
            onPress={() => updatePlayerCount(Math.min(15, playerCount + 1))}
            activeOpacity={0.8}
          >
            <Text style={styles.counterButtonText}>+</Text>
          </TouchableOpacity>
        </View>


        <Text style={styles.rangeText}>Min: 3 players • Max: 15 players</Text>

        {/* ✨ NEW: Imposter Count Selector */}
        <View style={styles.imposterBox}>
          <Text style={styles.imposterHeader}>🎭 Select Number of Imposters</Text>
          <View style={styles.imposterOptions}>
            {availableImposterOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.optionButton,
                  imposterCount === option && styles.selectedOption
                ]}
                onPress={() => setImposterCount(option)}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.optionText,
                  imposterCount === option && styles.selectedOptionText
                ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.infoText}>
            Players: {playerCount} | Imposters: {imposterCount}
          </Text>
        </View>


        <TouchableOpacity 
          style={[styles.toggleButton, useCustomNames && styles.toggleButtonActive]}
          onPress={() => setUseCustomNames(!useCustomNames)}
          activeOpacity={0.8}
        >
          <Text style={styles.toggleButtonText}>
            {useCustomNames ? '✓ Custom Names Enabled' : '✏️ Use Custom Names (Optional)'}
          </Text>
        </TouchableOpacity>


        {useCustomNames && (
          <View style={styles.namesContainer}>
            <View style={styles.namesHeaderBox}>
              <Text style={styles.namesHeader}>✏️ Enter Player Names</Text>
              <Text style={styles.namesSubheader}>Leave blank for default names</Text>
            </View>
            {Array.from({ length: playerCount }).map((_, index) => (
              <View key={index} style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>{index + 1}</Text>
                <TextInput
                  style={styles.nameInput}
                  placeholder={`Player ${index + 1}`}
                  placeholderTextColor="#a7a9be"
                  value={playerNames[index]}
                  onChangeText={(text) => updatePlayerName(index, text)}
                  maxLength={15}
                />
              </View>
            ))}
          </View>
        )}


        <TouchableOpacity 
          style={styles.startButton} 
          onPress={handleStartGame}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonText}>🎮 START GAME</Text>
        </TouchableOpacity>


        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0e17',
  },
  contentContainer: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
  },
  headerBox: {
    width: '100%',
    backgroundColor: '#1a1a2e',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#2e2f3e',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fffffe',
    marginBottom: 5,
    textAlign: 'center',
  },
  subheader: {
    fontSize: 14,
    color: '#a7a9be',
    textAlign: 'center',
  },
  counterBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a2e',
    padding: 25,
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#ff8906',
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  counterButton: {
    backgroundColor: '#ff8906',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  counterButtonText: {
    color: '#fffffe',
    fontSize: 36,
    fontWeight: 'bold',
  },
  countDisplay: {
    alignItems: 'center',
    marginHorizontal: 40,
  },
  playerCount: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#ff8906',
  },
  playersLabel: {
    fontSize: 14,
    color: '#a7a9be',
    marginTop: -5,
  },
  rangeText: {
    fontSize: 12,
    color: '#a7a9be',
    marginBottom: 25,
  },
  // ✨ NEW: Imposter selector styles
  imposterBox: {
    width: '100%',
    backgroundColor: '#1a1a2e',
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
    borderWidth: 2,
    borderColor: '#7f5af0',
  },
  imposterHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fffffe',
    marginBottom: 15,
    textAlign: 'center',
  },
  imposterOptions: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 15,
  },
  optionButton: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#2e2f3e',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#7f5af0',
  },
  selectedOption: {
    backgroundColor: '#7f5af0',
    borderColor: '#7f5af0',
    shadowColor: '#7f5af0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  optionText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#a7a9be',
  },
  selectedOptionText: {
    color: '#fffffe',
  },
  infoText: {
    fontSize: 14,
    color: '#a7a9be',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  toggleButton: {
    backgroundColor: '#2e2f3e',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#7f5af0',
    width: '100%',
  },
  toggleButtonActive: {
    backgroundColor: '#7f5af0',
    borderColor: '#7f5af0',
  },
  toggleButtonText: {
    color: '#fffffe',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  namesContainer: {
    width: '100%',
    marginBottom: 20,
  },
  namesHeaderBox: {
    backgroundColor: '#1a1a2e',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#2e2f3e',
  },
  namesHeader: {
    fontSize: 16,
    color: '#fffffe',
    marginBottom: 5,
    fontWeight: '600',
    textAlign: 'center',
  },
  namesSubheader: {
    fontSize: 12,
    color: '#a7a9be',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    paddingLeft: 15,
    borderWidth: 2,
    borderColor: '#2e2f3e',
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff8906',
    width: 30,
  },
  nameInput: {
    flex: 1,
    color: '#fffffe',
    padding: 15,
    fontSize: 16,
  },
  startButton: {
    backgroundColor: '#ff8906',
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginTop: 10,
    marginBottom: 15,
    width: '100%',
    shadowColor: '#ff8906',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  startButtonText: {
    color: '#fffffe',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  backButton: {
    paddingVertical: 12,
    marginBottom: 30,
  },
  backButtonText: {
    color: '#a7a9be',
    fontSize: 16,
    fontWeight: '600',
  },
});
