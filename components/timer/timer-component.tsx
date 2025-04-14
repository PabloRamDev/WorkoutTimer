import { useWorkoutTimerStore } from '@/state/workout-timer-store';
import React from 'react'
import { View, StyleSheet, Text } from 'react-native'

type timerProps = {
  time: number;
}
export default function TimerComponent({time} : timerProps) {
    const { currentInterval, workRestIntervals } = useWorkoutTimerStore();
    
  return (
    <View style={timerComponentStyles.container}>
              <View style={timerComponentStyles.titleSection}>
          <Text
            style={timerComponentStyles.titleText}
          >{`${currentInterval && currentInterval?.item?.id !== 7 ? currentInterval?.index + 1 : currentInterval?.index} / ${(workRestIntervals.length - 1)}`}</Text>
        </View>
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
  },
  timerText: {
    display: "flex",
    position: "relative",
    fontFamily: "Russo One",
    fontSize: 200,
    height: 200,
    lineHeight: 200,
    includeFontPadding: true,
    paddingTop: 200 - (200 * 0.88),
    textAlign: "center",
    color: "#1D2126"
  }, 
  titleSection: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  titleText: {
    fontFamily: "Russo One",
    fontSize: 32,
    color: "#1D2126",
  }
})