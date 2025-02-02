import React, { useState, useEffect} from 'react'
import { useWorkoutTimerStore } from '@/state/workout-timer-store'
import { View, Text, StyleSheet } from 'react-native'
import { workoutTimerStatus } from '@/types/workout-timer';

export default function TotalTimeComponent() {

    const {globalTimer, currentInterval, globalTimerCountDown} = useWorkoutTimerStore();    

  return (
    <View style={totalTimeStyles.container}>
        <Text style={totalTimeStyles.text}>
            {globalTimer?.timer.format("mm:ss") } 
        </Text>
    </View>
  )
}

const totalTimeStyles = StyleSheet.create({
    container: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        fontFamily: "Russo One",
        fontSize: 48,
        color: "#1D2126"
    }
})