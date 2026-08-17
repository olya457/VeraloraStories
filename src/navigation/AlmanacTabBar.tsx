import React from 'react';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import type {MainTabParamList} from './types';

type TabName = keyof MainTabParamList;

const icons: Record<TabName, string> = {
  Library: '📚',
  Journeys: '🗺️',
  ReadingNow: '🌙',
  Notebook: '📝',
  Shelf: '❤️',
};

export function AlmanacTabBar({state, descriptors, navigation}: BottomTabBarProps) {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const name = route.name as TabName;
        const active = state.index === index;
        const options = descriptors[route.key].options;
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!active && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={active ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            onLongPress={() =>
              navigation.emit({type: 'tabLongPress', target: route.key})
            }
            style={styles.item}>
            <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
              <Text style={[styles.icon, active && styles.iconActive]}>
                {icons[name]}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 78,
    position: 'absolute',
    right: 16,
    bottom: 50,
    left: 16,
    paddingTop: 9,
    paddingBottom: 11,
    paddingHorizontal: 10,
    flexDirection: 'row',
    backgroundColor: 'rgba(19,10,31,0.94)',
    borderWidth: 1,
    borderColor: '#2f1d3f',
    borderRadius: 28,
    shadowColor: '#000',
    shadowOpacity: Platform.OS === 'ios' ? 0.34 : 0.22,
    shadowRadius: 18,
    shadowOffset: {width: 0, height: 10},
    elevation: 18,
  },
  item: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {backgroundColor: '#4a203d'},
  icon: {color: '#8d779c', fontSize: 24},
  iconActive: {color: colors.pink},
});
