import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import TercihListemEkrani from './src/screens/TercihListemEkrani';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Ekranın altındaki iki sekmeyi oluşturan yapı
function AltSekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const ikonAdi =
            route.name === 'Liste'
              ? focused ? 'school' : 'school-outline'
              : focused ? 'bookmark' : 'bookmark-outline';
          return <Ionicons name={ikonAdi} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#1d4ed8',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{ title: 'Üniversiteler' }}
      />
      <Tab.Screen
        name="TercihListem"
        component={TercihListemEkrani}
        options={{ title: 'Tercih listem' }}
      />
    </Tab.Navigator>
  );
}

// Alt sekmeler ile Detay sayfasını birbirine bağlayan ana yapı
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="AnaSayfa"
          component={AltSekmeler}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetayEkrani}
          options={{ title: 'Üniversite Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}