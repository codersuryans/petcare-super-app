import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, ActivityIndicator } from 'react-native';
import { AuthContext } from '../context/AuthContext';

import HomeScreen from '../screens/HomeScreen';
import ChatbotScreen from '../screens/ChatbotScreen';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import CommunityScreen from '../screens/CommunityScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ 
      headerShown: false,
      tabBarActiveTintColor: '#22c55e',
      tabBarInactiveTintColor: '#94a3b8',
      tabBarStyle: { paddingBottom: 8, paddingTop: 8, height: 60, borderTopColor: '#f1f5f9' }
    }}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🏠</Text> }} />
      <Tab.Screen name="Appointments" component={AppointmentsScreen} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🩺</Text> }} />
      <Tab.Screen name="Chatbot" component={ChatbotScreen} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🤖</Text> }} />
      <Tab.Screen name="Community" component={CommunityScreen} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🐾</Text> }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🐶</Text> }} />
    </Tab.Navigator>
  );
}

function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { userToken, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#22c55e" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {userToken !== null ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
