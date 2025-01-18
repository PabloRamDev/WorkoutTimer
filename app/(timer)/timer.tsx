import BackButton from "@/components/timer/back-button";
import IntervalListComponent from "@/components/timer/interval-list-component";
import TimerActionButton from "@/components/timer/timer-action-button";
import TimerComponent from "@/components/timer/timer-component";
import TimerIntervalName from "@/components/timer/timer-interval-name";
import TotalTimeComponent from "@/components/timer/total-time-component";
import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { workoutTimerStatus } from "@/types/workout-timer";
import { ImageSource } from "expo-image";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Vibration } from "react-native";

export default function Timer() {
  const {
    currentInterval,
    updateCurrentInterval,
    setCurrentInterval,
    workRestIntervals,
  } = useWorkoutTimerStore();

  const vibrate = () => {
    Vibration.vibrate()
  }

  useEffect(() => {
    if (currentInterval) {
      if (currentInterval.time === 0) {
        setCurrentInterval(
          workRestIntervals[currentInterval.index + 1],
          currentInterval.index + 1
        );
      }else if(currentInterval.time <= 3){
        vibrate();
      }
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
    <SafeAreaView style={[timerStyles.mainContainer,{backgroundColor: currentInterval?.backgroundColor}]}>
      <View style={[timerStyles.mainContainer,{backgroundColor: currentInterval?.backgroundColor}]}>
        <BackButton href="" />
        <View style={timerStyles.timerContainer}>
          <TotalTimeComponent />
          {currentInterval && currentInterval?.item !== null ? (
            <>
              <TimerComponent time={currentInterval.time} />
              <TimerIntervalName
                title={currentInterval.item.title}
                icon={currentInterval.item.iconDark as ImageSource}
              />
            </>
          ) : null}
        </View>
        <View style={timerStyles.listContainer} >
          <IntervalListComponent />
        </View>
        <View style={timerStyles.mainButtonContainer}>
      <TimerActionButton />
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
    paddingHorizontal: 16,
    width: "100%",
    backgroundColor: "#75FB95",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 8,
  },
  titleContainer: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  timerContainer: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 0,
  },
  mainButtonContainer: {
    display: "flex",
    alignSelf: "center",
    width: "100%",
    height: "auto",
  },
});
