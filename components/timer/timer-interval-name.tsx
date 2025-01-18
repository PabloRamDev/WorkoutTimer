import React from 'react'
import {View, Text, StyleSheet} from "react-native";
import { Image, ImageSource } from 'expo-image';

type timerIntervalNameProps = {
    title: string
    icon: ImageSource
} 

export default function TimerIntervalName({title, icon} : timerIntervalNameProps) {
  return (
    <View style={timerIntervalNameStyles.container}>
        <Text style={timerIntervalNameStyles.title}>
            {title}
        </Text>
        <Image source={icon} style={timerIntervalNameStyles.icon} />
    </View>
  )
}

const timerIntervalNameStyles = StyleSheet.create({
    container: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        gap: 4,
    },
    title: {
        fontFamily: "Russo One",
        fontSize: 32,
        color: "#1D2126",
        textTransform: "uppercase",
    },
    icon:{
        width: 32,
        height: 32
    }
})