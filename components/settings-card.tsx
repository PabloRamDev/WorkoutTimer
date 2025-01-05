import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

type settingsCardProps = {
    title: string,
}

export default function SettingsCard({title} : settingsCardProps) {
  return (
    <View style={settingsCardStyle.mainContainer}>
        <Text style={settingsCardStyle.title}>{title}</Text>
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
        backgroundColor: "#2B3035"
    },
    title: {

        width:"100%",
        fontFamily: "Russo One",
        fontSize: 16,
        color: "#fff",
        textTransform: "uppercase",
    }

})