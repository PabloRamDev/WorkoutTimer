import React, { useState } from "react";
import { ImageSource } from "expo-image";
import { View, Text, StyleSheet, SafeAreaView, Vibration } from "react-native";
// import { AudioPlayer, useAudioPlayer } from 'expo-audio';
import BackButton from "@/components/timer/back-button";
import IntervalListComponent from "@/components/timer/interval-list-component";
import TimerActionButton from "@/components/timer/timer-action-button";
import TimerComponent from "@/components/timer/timer-component";
import TimerIntervalName from "@/components/timer/timer-interval-name";
import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { workoutTimerStatus } from "@/types/workout-timer";
import useIntervalTimer from "@/hooks/use-interval-timer";
import { useAudioPlayer } from "expo-audio";
import { StatusBar } from "expo-status-bar";
import { useTranslation } from "react-i18next";

export default function Timer() {
  const {
    currentInterval,
    currentTimerTimeUpdate,
    globalTimerCountDown,
    globalTimer,
  } = useWorkoutTimerStore();

  const {t} = useTranslation();

  const [elapsedTime, setElapsedTime] = useState<number>(0);

  const vibrate = () => {
    Vibration.vibrate();
  };

  const playAudio = (audioPlayer: any) => {
    audioPlayer.seekTo(0);
    audioPlayer.play();
  };

  const boxingBellSoundFx = require("@/assets/sound/boxing-bell.mp3");
  const clockBeepSoundFx = require("@/assets/sound/clock-beep.mp3");
  const refereeWhistleSoundFx = require("@/assets/sound/referee-whistle.mp3");

  const boxingBellPlayer = useAudioPlayer(boxingBellSoundFx);
  const clockBeepPlayer = useAudioPlayer(clockBeepSoundFx);
  const refereeWhistlePlayer = useAudioPlayer(refereeWhistleSoundFx);

  useIntervalTimer({
    intervalMs: 1000,
    isActive:
      currentInterval?.status === workoutTimerStatus.RUNNING &&
      currentInterval?.item?.id !== 7,
    onTick: () => {
        switch (currentInterval && currentInterval?.time - 1) {
          case 0:
            if (
              currentInterval?.item?.id === 1 ||
              currentInterval?.item?.id === 3
            ) {
              playAudio(refereeWhistlePlayer);
            } else {
              playAudio(boxingBellPlayer);
            }
            break;
          case 1:
            playAudio(clockBeepPlayer);
             break;
          case 2:
            playAudio(clockBeepPlayer);
             break;
          case 3:
            playAudio(clockBeepPlayer);
            break;
          case 4:
            if(currentInterval?.item?.id === 1) playAudio(clockBeepPlayer); break;
        }
      globalTimerCountDown();
      currentTimerTimeUpdate(-1);
      setElapsedTime(elapsedTime + 1);
    },
  });

  return (
    <SafeAreaView
      style={[
        timerStyles.safeArea,
        { backgroundColor: currentInterval?.backgroundColor },
      ]}
    >
      <View
        style={[
          timerStyles.mainContainer,
          // { backgroundColor: currentInterval?.backgroundColor },
        ]}
      >
        <View
          style={{
            width: "100%",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <BackButton text={true} />
        </View>

        <View style={timerStyles.timerContainer}>
          {/* <TotalTimeComponent /> */}
          {currentInterval && currentInterval?.item !== null ? (
            <>
              <TimerComponent time={currentInterval.time} />
              <TimerIntervalName
                title={t(`workoutSettings.${currentInterval.item.title.toLowerCase()}`)}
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
      <StatusBar style="dark" />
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
  safeArea: {
    flex: 1,
    paddingTop: 32,
    height: "100%",
    flexDirection: "column",
    flexWrap: "wrap",
  },
  mainContainer: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 8,
  },
  titleContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  listContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  timerContainer: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    paddingVertical: 16,
    justifyContent: "center",
    alignItems: "center",
    gap: 0,
  },
  mainButtonContainer: {
    display: "flex",
    alignSelf: "center",
    width: "100%",
  },
});
