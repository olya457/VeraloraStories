import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {OnboardingScreen} from '../screens/Onboarding/OnboardingScreen';
import {StoryDetailScreen} from '../screens/Library/StoryDetailScreen';
import {JourneyDetailScreen} from '../screens/Journeys/JourneyDetailScreen';
import {TabNavigation} from './TabNavigation';
import {stackScreenOptions} from './navigationTheme';
import type {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function MainNavigation({introDone}: {introDone: boolean}) {
  return (
    <Stack.Navigator
      initialRouteName={introDone ? 'Tabs' : 'Onboarding'}
      screenOptions={stackScreenOptions}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Tabs" component={TabNavigation} />
      <Stack.Screen name="StoryDetail" component={StoryDetailScreen} />
      <Stack.Screen name="JourneyDetail" component={JourneyDetailScreen} />
    </Stack.Navigator>
  );
}
