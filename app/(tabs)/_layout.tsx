import React from 'react'
import { Tabs } from 'expo-router'

export default function TabLayout() {
  return (
    <Tabs screenOptions={({route}) => ({
        headerStyle:
        {
        backgroundColor: route.name === "timer" ? "#E6FD54" : "#1D2126"},
        tabBarStyle: {
            display: route.name === "index" || route.name === "timer" ? "none" : "flex"
        }
        })}>
        <Tabs.Screen name='index' options={{href: null, headerShown: false}}/>

    </Tabs>
  )
}
