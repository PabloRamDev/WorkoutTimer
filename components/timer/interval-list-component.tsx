import { useWorkoutTimerStore } from '@/state/workout-timer-store'
import React from 'react'
import { View, ScrollView, Text, StyleSheet} from "react-native"
import IntervalListItem from './interval-list-item'

export default function IntervalListComponent() {
    const {workRestIntervals} = useWorkoutTimerStore()
  return (
    <ScrollView contentContainerStyle={intervalListStyles.container}>
        {workRestIntervals.map((item, index) => {
            return (
                <IntervalListItem key={index} index={index} title={item.title}/>
            )
        })}
    </ScrollView>
  )
}



const intervalListStyles = StyleSheet.create({
    container: {
      flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
    },

}) 