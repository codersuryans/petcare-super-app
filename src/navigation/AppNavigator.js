import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ChatbotScreen from '../screens/ChatbotScreen';

const Tab = createBottomTabNavigator();

const AppointmentsMock = () => <View style={{flex:1, justifyContent:'center', alignItems:'center'}}><Text>Appointments</Text></View>;
const CommunityMock = () => <View style={{flex:1, justifyContent:'center', alignItems:'center'}}><Text>Community</Text></View>;

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ 
        headerShown: false,
        tabBarActiveTintColor: '#22c55e',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarStyle: { paddingBottom: 8, paddingTop: 8, height: 60, borderTopColor: '#f1f5f9' }
      }}>
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🏠</Text> }} />
        <Tab.Screen name="Appointments" component={AppointmentsMock} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🩺</Text> }} />
        <Tab.Screen name="Chatbot" component={ChatbotScreen} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🤖</Text> }} />
        <Tab.Screen name="Community" component={CommunityMock} options={{ tabBarIcon: () => <Text style={{fontSize: 20}}>🐾</Text> }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
