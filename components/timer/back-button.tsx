import React from 'react'
import { Pressable, View, Text, StyleSheet, Alert } from 'react-native'
import { router } from 'expo-router'
import { MaterialIcons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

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
    alert?: alertProps | undefined,
    toHome?: boolean
}
export default function BackButton({color, text, alert, toHome}: backButtonProps) {

    
    const {t} = useTranslation();
    const createAlert = (props: alertProps) => {
        Alert.alert(props.title, props.message, [
            {
              text: props.cancel.text,
              style: 'cancel',
            },
            {text: props.ok.text, onPress: () => (
                props.ok.callback ? props.ok.callback() :
                router.back())},]
    )}

  return (

        <Pressable style={backButtonStyles.mainContainer} onPress={alert ? () => createAlert(alert) : toHome ? () => router.push("/") : () => router.back() }>
            <MaterialIcons name='arrow-back' size={24} color={color ?? "#1D2126"}/>
            {text && <Text style={[backButtonStyles.text, {color: color}]}>
             {t(`common.back`)}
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
