import React from "react";
import {
  View,
  Text,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputChangeEventData,
} from "react-native";
import { Image, ImageSource } from "expo-image";
import NumberInput from "./number-input";
import {
  settingsCardProps,
  workoutSettingValueEnum,
} from "@/types/settings-card";
import { useTranslation } from "react-i18next";

export default function SettingsCard(props: settingsCardProps) {
  const { id, icon, title, value, valueType } = props;
    const { i18n, t } = useTranslation();

  return (
    <View style={settingsCardStyle.mainContainer}>
      <View style={settingsCardStyle.contentSection}>
        <Image source={icon} style={settingsCardStyle.icon} />
        <View style={settingsCardStyle.textSection}>
          <Text style={settingsCardStyle.title}>{t(title)}</Text>
        </View>
      </View>

      <NumberInput id={id} valueType={valueType} title={title}/>
    </View>
  );
}

const settingsCardStyle = StyleSheet.create({
  mainContainer: {
    flex: 1,
    padding: 16,
    width: "100%",
    flexDirection: "row",
    borderRadius: 12,
    backgroundColor: "#2B3035",
    gap: "auto",
    height: "auto",
    maxHeight: 90,
  },
  contentSection: {
    width: "60%",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  textSection: {
    // width: "80%",
    // flex: 1,
    height: "auto",
    flexShrink: 1,
    paddingVertical: "auto",
    // textOverflow: "wrap",
    flexDirection: "column",
    justifyContent: "center",
    gap: 0,
    // backgroundColor: "#ff00ff"
  },
  title: {
    // flex: 1,
    flexShrink: 1,
    fontFamily: "Russo One",
    fontSize: 16,
    color: "#fff",
    textTransform: "uppercase",
    // backgroundColor: "#00ff00",
    // paddingTop: 12
  },
  subtitle: {
    // flex: 1,
    flexShrink: 1,
    fontFamily: "Russo One",
    fontSize: 12,
    color: "#E6FD54",
    textTransform: "uppercase",
    // paddingBottom: 10
  },
  icon: {
    width: 36,
    height: 36,
  },
});
