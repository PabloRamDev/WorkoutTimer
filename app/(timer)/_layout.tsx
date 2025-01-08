import React from 'react'
import { Tabs } from 'expo-router'
import { StatusBar } from "expo-status-bar";


export default function TabLayout() {
  return (
    <>
    <Tabs screenOptions={({route}) => ({
        headerStyle:
        {
        backgroundColor: route.name === "timer" ? "#E6FD54" : "#1D2126"},
        tabBarStyle: {
            display: route.name === "index" || route.name === "timer" ? "none" : "flex"
        }
        })}>
        <Tabs.Screen name='timer' options={{href: null, headerShown: false}}/>
    </Tabs>
    <StatusBar style='dark' backgroundColor='#E6FD54' />
    </>
  )
}
