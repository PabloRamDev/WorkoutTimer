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
        width: "60%",
        flexDirection: "row",
        gap: 8,
    },
    title: {
        flex: 1,
        fontFamily: "Russo One",
        fontSize: 16,
        color: "#fff",
        textTransform: "uppercase",
    },
    icon:{
        width: 40,
        height: 40
    }
})