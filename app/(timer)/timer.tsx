import BackButton from '@/components/back-button';
import React from 'react'
import { View, Text, StyleSheet, SafeAreaView } from 'react-native'

export default function Timer() {
  return (
    <SafeAreaView style={timerStyles.mainContainer}>
       <View style={timerStyles.mainContainer}>
    <BackButton href='' />
       </View>
    </SafeAreaView>
  )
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
    backgroundColor: "#75FB95",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 16,
  },
  titleContainer: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  settingsContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 8,
  },
  mainButtonContainer: {
    display: "flex",
    alignSelf: "flex-end",
    marginStart: "100%",
    width: "100%",
    height: "auto",
    marginBottom: 20
    
  }
});
