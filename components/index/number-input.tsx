import React, { useState } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  NativeSyntheticEvent,
  TextInputChangeEventData,
  Text,
} from "react-native";
import InputChangeButton from "./input-change-button";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import { workoutSettingValueEnum } from "@/types/settings-card";

type numberInputProps = {
  id: number;
  valueType: workoutSettingValueEnum;
  title: string;
};

export default function NumberInput({
  id,
  valueType,
  title,
}: numberInputProps) {
  const { settings, updateSettings } = useWorkoutSettingsStore();

  const settingsData = settings.find((item) => item.id === id) ?? settings[0];

  const onNumberChange = (
    e: NativeSyntheticEvent<TextInputChangeEventData>
  ) => {
    if (parseInt(e.nativeEvent.text)) {
      updateSettings(id, {
        ...settingsData,
        value: parseInt(e.nativeEvent.text),
      });
    } else {
      updateSettings(id, { ...settingsData, value: 1 });
    }
  };

  const onChangeButtonPress = (number: number) => {
    if (settingsData.value === 1 && number === -1) {
      return updateSettings(id, { ...settingsData, value: 1 });
    }
    updateSettings(id, {
      ...settingsData,
      value: (settingsData.value += number),
    });
  };

  return (
    <View style={numberInputStyles.container}>
      <InputChangeButton
        icon="remove"
        onPress={() => onChangeButtonPress(-1)}
      />
      {/* <Text style={numberInputStyles.text}>10</Text> */}
      <View style={numberInputStyles.texContainer}>
        <TextInput
          style={numberInputStyles.text}
          value={settingsData.value.toString()}
          onChange={onNumberChange}
          placeholder={settingsData.value.toString()}
          placeholderTextColor="#8a9832"
          keyboardType="numeric"
          selectTextOnFocus={true}
          selectionColor="#8a9832"
          inputMode="numeric"
        />
        {valueType === workoutSettingValueEnum.TIME ? (
          <Text style={numberInputStyles.subtitle}>{"seconds"}</Text>
        ) : (
          <Text style={numberInputStyles.subtitle}>{settingsData.value > 1 ? title : title.substring(0,title.length - 1)}</Text>
        )}
      </View>
      <InputChangeButton icon="add" onPress={() => onChangeButtonPress(1)} />
    </View>
  );
}

const numberInputStyles = StyleSheet.create({
  container: {
    display: "flex",
    width: "40%",
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#000000",
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 40,
    gap: 8,
  },
  texContainer: {
    display: "flex",
    flexDirection: "column",
    height: "auto",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  text: {
    fontFamily: "Russo One",
    fontSize: 24,
    color: "#E6FD54",
  },
  subtitle: {
    // flex: 1,
    flexShrink: 1,
    fontFamily: "Russo One",
    fontSize: 10,
    color: "#E6FD54",
    textTransform: "uppercase",
    paddingBottom: 5,
  },
});
