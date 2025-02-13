import React from 'react'
import { Pressable, View, Text, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import { MaterialIcons } from '@expo/vector-icons'

type backButtonProps = {
    color?: string
    text?: boolean
}
export default function BackButton({color, text}: backButtonProps) {
  return (

        <Pressable style={backButtonStyles.mainContainer} onPress={() => router.back() }>
            <MaterialIcons name='arrow-back' size={24} color={color ?? "#1D2126"}/>
            {         text &&<Text style={[backButtonStyles.text, {color: color}]}>
                Back
            </Text>}
   
        </Pressable>
  )
}

const backButtonStyles = StyleSheet.create({
    mainContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        alignSelf: "stretch",
        gap: 4,
    },
    text: {
        fontFamily: "Russo One",
        fontSize: 16,
        color: "#1D2126"
    }
})
