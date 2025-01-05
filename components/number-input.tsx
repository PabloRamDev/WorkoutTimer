import React, { useState } from 'react'
import { View, Pressable, Text, StyleSheet, TextInput, NativeSyntheticEvent, TextInputChangeEventData} from 'react-native'
import InputChangeButton from './input-change-button'
import { MaterialIcons } from '@expo/vector-icons'


type numberInputProps = {
    value: number
}

export default function NumberInput({value} : numberInputProps) {

    const [number, setNumber] = useState<string>()
  return (
    <View style={numberInputStyles.container}>
        <InputChangeButton icon="remove" onPress={() => console.log("hello")}/>
        {/* <Text style={numberInputStyles.text}>10</Text> */}
        <TextInput style={numberInputStyles.text} value={number} onChange={e => setNumber(e.nativeEvent.text)} placeholder={value.toString()} placeholderTextColor="#E6FD54" keyboardType="numeric" />
        <InputChangeButton icon="add" onPress={() => console.log("hello")}/>
    </View>
  )
}


const numberInputStyles = StyleSheet.create({

    container: {
        display: "flex",
        width: "40%",
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#000000",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 9999,
        gap: 8,
    },
    text: {

        fontFamily: "Russo One",
        fontSize: 24,
        color: "#E6FD54",
        
    }
})