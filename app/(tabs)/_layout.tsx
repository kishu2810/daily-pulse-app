import { Tabs } from 'expo-router';
import React from 'react';
import { IconSymbol } from '@/components/ui/icon-symbol';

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
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
