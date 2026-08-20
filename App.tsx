import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';

import { DataProvider, useData } from './src/context/DataContext';
import { COLORS } from './src/theme';
import AccueilScreen from './src/screens/AccueilScreen';
import AgendaScreen from './src/screens/AgendaScreen';
import ChiffreScreen from './src/screens/ChiffreScreen';
import DettesScreen from './src/screens/DettesScreen';

const Tab = createBottomTabNavigator();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: COLORS.bgTop,
    card: '#15121c',
    border: COLORS.cardBorder,
    primary: COLORS.gold,
    text: COLORS.textPrimary,
  },
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.gold,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: '#15121c',
          borderTopColor: COLORS.cardBorder,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 10.5, fontWeight: '700' },
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            Accueil: 'home',
            Agenda: 'calendar',
            Chiffre: 'trending-up',
            Dettes: 'people',
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Accueil" component={AccueilScreen} options={{ tabBarLabel: 'ACCUEIL' }} />
      <Tab.Screen name="Agenda" component={AgendaScreen} options={{ tabBarLabel: 'AGENDA' }} />
      <Tab.Screen name="Chiffre" component={ChiffreScreen} options={{ tabBarLabel: 'CHIFFRE' }} />
      <Tab.Screen name="Dettes" component={DettesScreen} options={{ tabBarLabel: 'DETTES' }} />
    </Tab.Navigator>
  );
}

function Loader() {
  const { loading } = useData();
  if (!loading) return null;
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgTop, alignItems: 'center', justifyContent: 'center', position: 'absolute', width: '100%', height: '100%', zIndex: 10 }}>
      <ActivityIndicator color={COLORS.gold} size="large" />
    </View>
  );
}

export default function App() {
  return (
    <DataProvider>
      <StatusBar style="light" />
      <NavigationContainer theme={navTheme}>
        <Tabs />
      </NavigationContainer>
      <Loader />
    </DataProvider>
  );
}
