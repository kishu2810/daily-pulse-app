import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: 'black',
          borderBottomWidth: 1,       
          borderBottomColor: '#444',  
        },
        headerTintColor: 'white',
        tabBarStyle: { backgroundColor: 'black' },    
        tabBarActiveTintColor: 'white',                
        tabBarInactiveTintColor: '#888',                 
        headerTitleStyle: { color: 'white' },         
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          headerShown:false,
          tabBarIcon: ({ color }) => <Ionicons size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}
