import React from 'react'
import { Tabs } from 'expo-router'

export default function TabLayout() {
  return (
    <Tabs screenOptions={({route}) => ({
        headerStyle:{
        backgroundColor: "#1D2126"},
        tabBarStyle: {
            display: route.name === "index" ? "none" : "flex"
        }
        })}>
        <Tabs.Screen name='index' options={{href: null}}/>

    </Tabs>
  )
}
