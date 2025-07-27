import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import translationEn from "./locales/en-US/translation.json";
import translationCL from "./locales/es-CL/translation.json";
import translationES from "./locales/es/translation.json";

const resources = {
  "es-CL": { translation: translationCL },
  "es": { translation: translationES },
  "en-US": { translation: translationEn },
  "es-419": {translation: translationES},
  "es-US": {translation: translationES}
};

const initI18n = async () => {

    const locale = Localization.getLocales();

    console.log(locale)

  i18n.use(initReactI18next).init({
    compatibilityJSON: "v4",
    resources,
    lng: locale[0].languageTag,
    fallbackLng: "es-CL",
    interpolation: {
      escapeValue: false,
    },
  });
};

initI18n();

export default i18n;
