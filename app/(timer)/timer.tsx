import BackButton from "@/components/timer/back-button";
import TimerComponent from "@/components/timer/timer-component";
import TotalTimeComponent from "@/components/timer/total-time-component";
import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { workoutTimerStatus } from "@/types/workout-timer";
import React, { useEffect } from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";

export default function Timer() {
  const { currentInterval, updateCurrentInterval, setGlobalTimer } = useWorkoutTimerStore();

  useEffect(() => {
    if (currentInterval) {
      const interval = setInterval(() => {
        updateCurrentInterval(
          currentInterval ? currentInterval.time - 1 : 0,
          workoutTimerStatus.RUNNING
        );
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentInterval]);

  return (
    <SafeAreaView style={timerStyles.mainContainer}>
      <View style={timerStyles.mainContainer}>
        <BackButton href="" />
        <View style={timerStyles.timerContainer}>
          <TotalTimeComponent />
          <TimerComponent time={currentInterval ? currentInterval.time : 0} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const timerStyles = StyleSheet.create({
  title: {
    fontFamily: "Russo One",
    color: "#fff",
    fontSize: 32,
  },
  subtitle: {
    fontFamily: "Russo One",
    color: "#E6FD54",
    fontSize: 16,
  },
  mainContainer: {
    flex: 1,
    padding: 16,
    width: "100%",
    backgroundColor: "#75FB95",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 16,
  },
  titleContainer: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  timerContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  mainButtonContainer: {
    display: "flex",
    alignSelf: "flex-end",
    marginStart: "100%",
    width: "100%",
    height: "auto",
    marginBottom: 20,
  },
});
