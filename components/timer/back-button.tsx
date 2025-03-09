import React from 'react'
import { Pressable, View, Text, StyleSheet, Alert } from 'react-native'
import { router } from 'expo-router'
import { MaterialIcons } from '@expo/vector-icons'

type alertProps = {
    title: string,
    message: string,
    cancel: {
        text: string,
    },
    ok: {
        text: string,
        callback?: () => void,
    }
}
type backButtonProps = {
    color?: string
    text?: boolean,
    alert?: alertProps,
    toHome?: boolean
}
export default function BackButton({color, text, alert, toHome}: backButtonProps) {

    
    const createAlert = (props: alertProps) => {
        Alert.alert(props.title, props.message, [
            {
              text: props.cancel.text,
              onPress: () => console.log("hola"),
              style: 'cancel',
            },
            {text: props.ok.text, onPress: () => (
                props.ok.callback ? props.ok.callback() :
                router.back())},]
    )}

  return (

        <Pressable style={backButtonStyles.mainContainer} onPress={alert ? () => createAlert(alert) : toHome ? () => router.push("/(tabs)") : () => router.back() }>
            <MaterialIcons name='arrow-back' size={24} color={color ?? "#1D2126"}/>
            {         text &&<Text style={[backButtonStyles.text, {color: color}]}>
                Back
            </Text>}
   
        </Pressable>
  )
}

const backButtonStyles = StyleSheet.create({
    mainContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        alignSelf: "stretch",
        gap: 4,
    },
    text: {
        fontFamily: "Russo One",
        fontSize: 16,
        color: "#1D2126"
    }
})
