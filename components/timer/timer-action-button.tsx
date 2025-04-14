import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { workoutTimerStatus } from "@/types/workout-timer";
import { MaterialIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

export default function TimerActionButton() {
  const { currentInterval, workRestIntervals, setCurrentInterval, globalTimerCountDown, updateCurrentInterval } = useWorkoutTimerStore();

  const skipInterval = () => {
    if(currentInterval && currentInterval.index < workRestIntervals.length){
      setCurrentInterval(workRestIntervals[currentInterval?.index + 1], currentInterval?.index + 1)
      globalTimerCountDown(currentInterval.item?.value)
    }
  }

  const previousInterval = () => {
    if(currentInterval && currentInterval.item?.value !== undefined && currentInterval.index > 0 && currentInterval.index < workRestIntervals.length){
      setCurrentInterval(workRestIntervals[currentInterval?.index -1], currentInterval?.index - 1)
      globalTimerCountDown(-currentInterval.item?.value)
    }
  }

  const pauseCurrentInterval =() => {
    currentInterval?.status === workoutTimerStatus.PAUSED ?
    updateCurrentInterval(workoutTimerStatus.RUNNING) :
    updateCurrentInterval(workoutTimerStatus.PAUSED) 
  }
  return (
    <BlurView blurReductionFactor={0} intensity={10} tint="systemMaterialDark" experimentalBlurMethod="none" style={timerActionButtonStyles.container}>

        <Pressable onPress={previousInterval}>
          <MaterialIcons name="skip-previous" size={40} color="#e6e7e8"/>
        </Pressable>
        <Pressable style={timerActionButtonStyles.actionButton} onPress={pauseCurrentInterval}>
          {
            currentInterval?.status === workoutTimerStatus.PAUSED ?
            <MaterialIcons name="play-arrow" size={70} color="#e6e7e8" style={{top: 0}}/>
            :   <MaterialIcons name="pause" size={70} color="#e6e7e8" style={{top: 0}}/>
          }
       
        </Pressable>
        <Pressable onPress={skipInterval}>
          <MaterialIcons name="skip-next" size={40} color="#e6e7e8"/>
        </Pressable>
    </BlurView>
  );
}

const timerActionButtonStyles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    height: 82,
    width: "100%",
    borderRadius: 9999,
    paddingVertical: 2,
    paddingHorizontal: 32,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(43, 48, 53, 0.4)",
    overflow: "hidden"
  },
  textContainer: {
    flex: 1,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  actionButton: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  titleSection: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  titleText: {
    fontFamily: "Russo One",
    fontSize: 32,
    color: "#fff",
  },
  subtitleText: {
    fontFamily: "Russo One",
    fontSize: 12,
    color: "#fff",
  },
});
