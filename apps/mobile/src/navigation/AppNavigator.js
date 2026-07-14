import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text } from 'react-native';

import CreateScreen from '../screens/CreateScreen';
import ProjectsScreen from '../screens/ProjectsScreen';
import CharactersScreen from '../screens/CharactersScreen';
import ScenesScreen from '../screens/ScenesScreen';
import PlayerScreen from '../screens/PlayerScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TabIcon = ({ name, focused }) => {
  const icons = {
    create: '🎬',
    projects: '📁',
    characters: '👥',
    scenes: '🎭',
  };
  return (
    <Text style={{ fontSize: focused ? 22 : 18, opacity: focused ? 1 : 0.5 }}>
      {icons[name] || '📄'}
    </Text>
  );
};

const HomeTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
      tabBarStyle: {
        backgroundColor: '#12121a',
        borderTopColor: '#1a1a26',
        borderTopWidth: 1,
        paddingBottom: 4,
        height: 60,
      },
      tabBarActiveTintColor: '#a78bfa',
      tabBarInactiveTintColor: '#6b7280',
      headerShown: false,
    })}
  >
    <Tab.Screen name="create" component={CreateScreen} options={{ tabBarLabel: '创作' }} />
    <Tab.Screen name="projects" component={ProjectsScreen} options={{ tabBarLabel: '项目' }} />
    <Tab.Screen name="characters" component={CharactersScreen} options={{ tabBarLabel: '角色' }} />
    <Tab.Screen name="scenes" component={ScenesScreen} options={{ tabBarLabel: '场景' }} />
  </Tab.Navigator>
);

const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={HomeTabs} />
    <Stack.Screen name="Player" component={PlayerScreen} />
  </Stack.Navigator>
);

export default AppNavigator;
