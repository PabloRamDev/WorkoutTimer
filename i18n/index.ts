import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import translationEN from "./locales/en/translation.json";
import translationES from "./locales/es/translation.json";

const resources = {
  "es": { translation: translationES },
  "en": { translation: translationEN },

};

const initI18n = async () => {

    const locale = Localization.getLocales();

    console.log(locale)

  i18n.use(initReactI18next).init({
    compatibilityJSON: "v4",
    resources,
    lng: locale[0].languageCode ?? "es",
    fallbackLng: "es",
    interpolation: {
      escapeValue: false,
    },
  });
};

initI18n();

export default i18n;
