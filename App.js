import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import CategoryScreen from './src/screens/CategoryScreen';
import PlayerSetupScreen from './src/screens/PlayerSetupScreen';
import GameScreen from './src/screens/GameScreen';
import WordRevealScreen from './src/screens/WordRevealScreen';
import FirstPlayerScreen from './src/screens/FirstPlayerScreen'; // ✨ ADD THIS LINE
import EliminationScreen from './src/screens/EliminationScreen';
import RevealScreen from './src/screens/RevealScreen';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
  initialRouteName="Home"
  screenOptions={{
    headerStyle: {
      backgroundColor: '#0f0e17',
    },
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontWeight: 'bold',
    },
  }}
>
  <Stack.Screen 
    name="Home" 
    component={HomeScreen}
    options={{ headerShown: false }}
  />
  <Stack.Screen 
    name="Category" 
    component={CategoryScreen}
    options={{ title: 'Select Categories' }}
  />
  <Stack.Screen 
    name="PlayerSetup" 
    component={PlayerSetupScreen}
    options={{ title: 'Player Setup' }}
  />
  <Stack.Screen 
    name="Game" 
    component={GameScreen}
    options={{ 
      title: 'Game Setup',
      headerLeft: () => null,
    }}
  />
  <Stack.Screen 
    name="WordReveal" 
    component={WordRevealScreen}
    options={{ 
      title: 'Word Reveal',
      headerLeft: () => null,
      gestureEnabled: false,
    }}
  />
  {/* ✨ ADD THIS SCREEN HERE */}
  <Stack.Screen 
    name="FirstPlayer" 
    component={FirstPlayerScreen}
    options={{ 
      title: 'First Player',
      headerLeft: () => null,
      gestureEnabled: false,
    }}
  />
  {/* ✨ END */}
  <Stack.Screen 
    name="Elimination" 
    component={EliminationScreen}
    options={{ 
      title: 'Elimination',
      headerLeft: () => null,
      gestureEnabled: false,
    }}
  />
  <Stack.Screen 
    name="Reveal" 
    component={RevealScreen}
    options={{ 
      headerShown: false,
      gestureEnabled: false,
    }}
  />
</Stack.Navigator>
    </NavigationContainer>
  );
}
