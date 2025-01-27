import React, { useEffect } from "react";
import { ImageSource } from "expo-image";
import { View, Text, StyleSheet, SafeAreaView, Vibration } from "react-native";
// import { AudioPlayer, useAudioPlayer } from 'expo-audio';
import BackButton from "@/components/timer/back-button";
import IntervalListComponent from "@/components/timer/interval-list-component";
import TimerActionButton from "@/components/timer/timer-action-button";
import TimerComponent from "@/components/timer/timer-component";
import TimerIntervalName from "@/components/timer/timer-interval-name";
import TotalTimeComponent from "@/components/timer/total-time-component";
import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { workoutTimerStatus } from "@/types/workout-timer";
import useIntervalTimer from "@/hooks/use-interval-timer";

export default function Timer() {
  const {
    currentInterval,
    updateCurrentInterval,
    setCurrentInterval,
    workRestIntervals,
    currentTimerTimeUpdate,
    globalTimerCountDown,
  } = useWorkoutTimerStore();

  const vibrate = () => {
    Vibration.vibrate();
  };

  const playAudio = (audioPlayer: any) => {
    // audioPlayer.seekTo(0);
    // audioPlayer.play();
  };

  const boxingBellSoundFx = require("@/assets/sound/boxing-bell.mp3");
  const clockBeepSoundFx = require("@/assets/sound/clock-beep.mp3");
  const refereeWhistleSoundFx = require("@/assets/sound/referee-whistle.mp3");

  // const boxingBellPlayer = useAudioPlayer(boxingBellSoundFx);
  // const clockBeepPlayer = useAudioPlayer(clockBeepSoundFx);
  // const refereeWhistlePlayer = useAudioPlayer(refereeWhistleSoundFx);

  useIntervalTimer({
    intervalMs: 1000, // 1-second interval
    isActive: currentInterval?.status === workoutTimerStatus.RUNNING,
    onTick: () => {
      if (currentInterval && currentInterval.time !== undefined) {

      currentTimerTimeUpdate(-1);

        if (currentInterval.item?.id === 2) {
          // playAudio(boxingBellPlayer)
        } else if (
          currentInterval.item?.id === 1 ||
          currentInterval.item?.id === 3
        ) {
          // playAudio(refereeWhistlePlayer)
        }
      } else if (
        currentInterval !== null &&
        currentInterval.time > 0 &&
        currentInterval.time <= 3
      ) {
 
        vibrate();
        // playAudio(clockBeepPlayer);
        
      }


      globalTimerCountDown();
    },
  });

  // useEffect(() => {
  //   if (currentInterval) {
  //     if (currentInterval.time === 0) {
  //       setCurrentInterval(
  //         workRestIntervals[currentInterval.index + 1],
  //         currentInterval.index + 1
  //       );
  //       if(currentInterval.item?.id === 2){
  //         // playAudio(boxingBellPlayer)
  //       }else if (currentInterval.item?.id === 1 || currentInterval.item?.id === 3){
  //         // playAudio(refereeWhistlePlayer)
  //       }
  //     }else if(currentInterval.time > 0 && currentInterval.time <= 3 ){
  //       vibrate();
  //       // playAudio(clockBeepPlayer);
  //     }
  //     const interval = setInterval(() => {
  //       updateCurrentInterval(
  //         currentInterval ? currentInterval.time - 1 : 0,
  //         workoutTimerStatus.RUNNING
  //       );
  //     }, 1000);
  //     return () => clearInterval(interval);
  //   }
  // }, [currentInterval]);

  return (
    <SafeAreaView
      style={[
        timerStyles.mainContainer,
        { backgroundColor: currentInterval?.backgroundColor },
      ]}
    >
      <View
        style={[
          timerStyles.mainContainer,
          { backgroundColor: currentInterval?.backgroundColor },
        ]}
      >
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
        <View style={timerStyles.listContainer}>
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
