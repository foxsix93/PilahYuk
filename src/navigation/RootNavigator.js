// Navigasi: Tab bawah (Beranda/Panduan/Poin) + Stack di dalam tab Beranda
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import TabBar from '../components/TabBar';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import CategoryScreen from '../screens/CategoryScreen';
import DetailScreen from '../screens/DetailScreen';
import GuideScreen from '../screens/GuideScreen';
import PointsScreen from '../screens/PointsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack untuk tab Beranda: Home -> Search -> Category -> Detail (transisi slide halus)
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 280,
        contentStyle: { backgroundColor: '#F4F2E9' },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Search" component={SearchScreen} options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="Category" component={CategoryScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        tabBar={(props) => <TabBar {...props} />}
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: '#F4F2E9' } }}
      >
        <Tab.Screen name="HomeTab" component={HomeStack} />
        <Tab.Screen name="Panduan" component={GuideScreen} />
        <Tab.Screen name="Poin" component={PointsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
