import React from 'react'
import { Pressable, View, Text, StyleSheet } from 'react-native'
import { Link, RelativePathString } from 'expo-router'
import { MaterialIcons } from '@expo/vector-icons'

type backButtonProps = {
    href: RelativePathString
}
export default function BackButton({href} : backButtonProps) {
  return (
    <Link href={href}>
        <Pressable style={backButtonStyles.mainContainer}>
            <MaterialIcons name='arrow-back' size={24} color="#1D2126"/>
            <Text style={backButtonStyles.text}>
                Back
            </Text>
        </Pressable>
    </Link>
  )
}

const backButtonStyles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        flexDirection: "row",
        gap: 4
    },
    text: {
        fontFamily: "Russo One",
        fontSize: 16,
        color: "#1D2126"
    }
})
