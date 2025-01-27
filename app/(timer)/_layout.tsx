import React from 'react'
import { Tabs } from 'expo-router'
import { StatusBar } from "expo-status-bar";
import { useWorkoutTimerStore } from '@/state/workout-timer-store';


export default function TabLayout() {
    const {
      currentInterval,
    } = useWorkoutTimerStore();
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
    <StatusBar style='dark' backgroundColor={ currentInterval?.backgroundColor ?? '#E6FD54'} />
    </>
  )
}
