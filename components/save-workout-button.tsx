import { MaterialIcons } from '@expo/vector-icons'
import React from 'react'
import { Pressable, StyleSheet } from 'react-native'

export default function SaveWorkoutButton() {
  return (
    <Pressable style={saveWorkoutButtonStyles.container}>
        <MaterialIcons name='history' color={"#E6FD54"} size={32} />
    </Pressable>
  )
}

const saveWorkoutButtonStyles = StyleSheet.create({
    container: {
        flex: 1/2,
        height: 82,
        borderRadius: 16,
        padding: 16,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: "#E6FD54"
        // backgroundColor: "#E6FD54",
      },
})
