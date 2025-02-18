import React from 'react'
import { Tabs } from 'expo-router'

export default function TabLayout() {
  return (
    <Tabs screenOptions={({route}) => ({
        headerStyle:
        {
        backgroundColor: route.name === "my-workouts" ? "#E6FD54" : "#1D2126"},
        tabBarStyle: {
            display: "none"
        }
        })}>
        <Tabs.Screen name='workouts' options={{href: null, headerShown: false}}/>

    </Tabs>
  )
}
