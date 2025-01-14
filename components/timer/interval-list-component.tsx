import React from 'react'
import { View, ScrollView, Text, StyleSheet} from "react-native"

export default function IntervalListComponent() {
  return (
    <ScrollView contentContainerStyle={intervalListStyles.container}>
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