import React, { useEffect } from 'react';
import { Platform, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider, useDispatch } from 'react-redux';
import { store } from './store';
import { loadTodos } from './todosSlice';

import HomeScreen from './screens/HomeScreen';
import CompletedScreen from './screens/CompletedScreen';
import TodoDetailsScreen from './screens/TodoDetailsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack Navigator for Home with Todo Details
function HomeStack() {
  const isIOS = Platform.OS === 'ios';
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: isIOS,
        headerStyle: {
          backgroundColor: '#4a90e2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="HomeList" 
        component={HomeScreen}
        options={{ 
          title: 'Active Todos',
          headerShown: isIOS,
        }}
      />
      <Stack.Screen 
        name="TodoDetails" 
        component={TodoDetailsScreen}
        options={{ 
          title: 'Todo Details',
          headerShown: isIOS,
        }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator for Completed with Todo Details
function CompletedStack() {
  const isIOS = Platform.OS === 'ios';
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: isIOS,
        headerStyle: {
          backgroundColor: '#4a90e2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="CompletedList" 
        component={CompletedScreen}
        options={{ 
          title: 'Completed Todos',
          headerShown: isIOS,
        }}
      />
      <Stack.Screen 
        name="TodoDetails" 
        component={TodoDetailsScreen}
        options={{ 
          title: 'Todo Details',
          headerShown: isIOS,
        }}
      />
    </Stack.Navigator>
  );
}

// Bottom Tab Navigator
function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4a90e2',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: 'bold',
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen 
        name="Completed" 
        component={CompletedStack}
        options={{
          tabBarLabel: 'Completed',
        }}
      />
    </Tab.Navigator>
  );
}

// Component to load todos from AsyncStorage on startup
function AppContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadTodos());
  }, [dispatch]);

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <BottomTabs />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}
