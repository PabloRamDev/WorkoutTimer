import React, { useState } from "react";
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
import { useAudioPlayer } from "expo-audio";
import dayjs from "dayjs";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
import * as schema from "@/db/schema";
import { eq } from "drizzle-orm";

export default function Timer() {
  const {
    currentInterval,
    currentTimerTimeUpdate,
    globalTimerCountDown,
    globalTimer
  } = useWorkoutTimerStore();
    const db = useSQLiteContext();
    const drizzleDb = drizzle(db, { schema});
  
    const { data } = useLiveQuery(drizzleDb.select().from(schema.workoutValues).leftJoin(schema.settings, eq(schema.workoutValues.settingsId, schema.settings.id)))
  
  console.log(data)

  const [elapsedTime, setElapsedTime ] = useState<number>(0);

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
    intervalMs: 1000, // 1-second interval
    isActive: currentInterval?.status === workoutTimerStatus.RUNNING && currentInterval?.item?.id !== 7,
    onTick: () => {
      if (currentInterval && currentInterval.time !== undefined) {
  
        if (currentInterval.item?.id === 2 && currentInterval.time - 1 === 0) {
          playAudio(boxingBellPlayer)
        } else if (
          currentInterval.time - 1 === 0 && (
          currentInterval.item?.id === 1 ||
          currentInterval.item?.id === 3)
        ) {
          playAudio(refereeWhistlePlayer)
        }
        else if (
          currentInterval.time > 0 &&
          currentInterval.time <= 4 
        ) {
          vibrate();
          playAudio(clockBeepPlayer);
        
        }
  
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
        <View style={{width: "100%", flexDirection: "column", alignItems: "flex-start"}}>
                <BackButton text={true} />
    
                </View>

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
  safeArea: {
    flex: 1,
    paddingTop: 32,
    height: "100%",
    flexDirection: "column",
    flexWrap: "wrap"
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
    flex:1,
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
