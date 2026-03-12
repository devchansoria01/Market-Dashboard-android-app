import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BootSplash from 'react-native-bootsplash';

// Import your screens
import HomeScreen from './src/screens/HomeScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import LoginScreen from './src/screens/LoginScreen'; // <-- Add this import

const Stack = createNativeStackNavigator();

const App = () => {
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(null); // <-- Add login state

  useEffect(() => {
    const checkAppStatus = async () => {
      try {
        // Check both onboarding and login status at the same time
        const onboardingValue = await AsyncStorage.getItem('@hasSeenOnboarding');
        const tokenValue = await AsyncStorage.getItem('@userToken');

        setIsFirstLaunch(onboardingValue === null);
        setIsLoggedIn(tokenValue !== null); // True if a token exists
        
      } catch (error) {
        console.error('Error reading storage:', error);
        setIsFirstLaunch(false); 
        setIsLoggedIn(false);
      } finally {
        await BootSplash.hide({ fade: true });
      }
    };

    checkAppStatus();
  }, []);

  // Return null while checking to prevent flashes
  if (isFirstLaunch === null || isLoggedIn === null) {
    return null; 
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* CONDITION 1: Show Onboarding if it's their first time  */}
        {isFirstLaunch ? (
          <Stack.Screen name="Onboarding">
            {(props) => (
               <OnboardingScreen 
                 {...props} 
                 setHasSeenOnboarding={async () => {
                   await AsyncStorage.setItem('@hasSeenOnboarding', 'true');
                   setIsFirstLaunch(false); // This will automatically push them to the Login screen next!
                 }} 
               />
            )}
          </Stack.Screen>

        // CONDITION 2: Show Login if they aren't logged in 
        ) : !isLoggedIn ? (
          <Stack.Screen name="Login">
            {(props) => (
               <LoginScreen 
                 {...props} 
                 setIsLoggedIn={setIsLoggedIn} // Pass the function to update state
               />
            )}
          </Stack.Screen>

        // CONDITION 3: Show Home if they are fully logged in 
        ) : (
          <Stack.Screen name="Home">
            {(props) => (
              <HomeScreen 
                {...props} 
                setIsLoggedIn={setIsLoggedIn} // Pass this so Home can log out
              />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;