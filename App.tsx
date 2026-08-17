import React, {useEffect, useState} from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {SplashScreen} from './src/screens/Splash/SplashScreen';
import {MainNavigation} from './src/navigation/MainNavigation';
import {colors} from './src/theme/colors';
import {ReadingShelfProvider} from './src/state/ReadingShelfContext';
import {hasCompletedOnboarding} from './src/services/storage/onboardingStorage';

export default function App() {
  const [booting, setBooting] = useState(true);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    Promise.all([
      hasCompletedOnboarding().catch(error => {
        console.warn('Unable to restore onboarding state', error);
        return false;
      }),
      new Promise<void>(resolve => setTimeout(() => resolve(), 1500)),
    ]).then(([completed]) => {
      setIntroDone(Boolean(completed));
      setBooting(false);
    });
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      {booting ? (
        <SplashScreen />
      ) : (
        <NavigationContainer>
          <ReadingShelfProvider>
            <MainNavigation introDone={introDone} />
          </ReadingShelfProvider>
        </NavigationContainer>
      )}
    </SafeAreaProvider>
  );
}
