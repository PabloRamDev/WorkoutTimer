import React from 'react'
import { View, StyleSheet, Text } from 'react-native'

type timerProps = {
  time: string;
}
export default function Timer({time} : timerProps) {
  return (
    <View style={timerComponentStyles.container}>
      <Text style={timerComponentStyles.timerText}>
{time}
      </Text>
    </View>
  )
}

const timerComponentStyles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },
  timerText: {
    fontFamily: "Russo One",
    fontSize: 160,
    color: "#1D2126"
  }
})