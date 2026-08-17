import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {LibraryScreen} from '../screens/Library/LibraryScreen';
import {JourneysScreen} from '../screens/Journeys/JourneysScreen';
import {NotebookScreen} from '../screens/Notebook/NotebookScreen';
import {ReadingNowScreen} from '../screens/ReadingNow/ReadingNowScreen';
import {ShelfScreen} from '../screens/Shelf/ShelfScreen';
import {AlmanacTabBar} from './AlmanacTabBar';
import type {MainTabParamList} from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const renderTabBar = (props: React.ComponentProps<typeof AlmanacTabBar>) => (
  <AlmanacTabBar {...props} />
);

export function TabNavigation() {
  return (
    <Tab.Navigator
      initialRouteName="Library"
      screenOptions={{headerShown: false}}
      tabBar={renderTabBar}>
      <Tab.Screen name="Library" component={LibraryScreen} />
      <Tab.Screen name="Journeys" component={JourneysScreen} />
      <Tab.Screen name="ReadingNow" component={ReadingNowScreen} />
      <Tab.Screen name="Notebook" component={NotebookScreen} />
      <Tab.Screen name="Shelf" component={ShelfScreen} />
    </Tab.Navigator>
  );
}
