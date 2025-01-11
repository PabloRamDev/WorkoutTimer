import React from 'react'
import { View, StyleSheet, Text } from 'react-native'

type timerProps = {
  time: number;
}
export default function TimerComponent({time} : timerProps) {
  return (
    <View style={timerComponentStyles.container}>
      <Text style={timerComponentStyles.timerText}>
{time.toString()}
      </Text>
    </View>
  )
}

const timerComponentStyles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: -16
  },
  timerText: {
    verticalAlign: "middle",
    alignSelf: "center",
    fontFamily: "Russo One",
    fontSize: 155,
    color: "#1D2126"
  }
})