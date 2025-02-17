import React from 'react'
import { View, Text, StyleSheet, NativeSyntheticEvent, TextInputChangeEventData } from 'react-native'
import { Image, ImageSource } from 'expo-image'
import { settingsCardProps } from '@/types/settings-card'
import { useWorkoutSettingsStore } from '@/state/workout-settings-store'


export default function WorkoutCard(settings : settingsCardProps[]) {


  return (
    <View style={settingsCardStyle.mainContainer}>
                <View style={settingsCardStyle.textSection}>
        {
            settings.map(prop => {
                return (<Text style={settingsCardStyle.title}>{`${prop.title} : ${prop.value}`}</Text>)
            })
        }
        </View>



    </View>
  )
}

const settingsCardStyle = StyleSheet.create({
    mainContainer: {
        flex: 1,
        padding: 16,
        width: "100%",
        flexDirection:"row",
        borderRadius: 12,
        backgroundColor: "#2B3035",
        gap: "auto",
        height: "auto",
        maxHeight: 95
    },
    textSection: {
        width: "60%",
        flexDirection: "row",
        gap: 8,
    },
    title: {
        flex: 1,
        fontFamily: "Russo One",
        fontSize: 16,
        color: "#fff",
        textTransform: "uppercase",
    },
    icon:{
        width: 40,
        height: 40
    }

})