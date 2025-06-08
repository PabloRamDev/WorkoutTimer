import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import translationEn from "./locales/en-US/translation.json";
import translationCL from "./locales/es-CL/translation.json";

const resources = {
  "es-CL": { translation: translationCL },
  "en-US": { translation: translationEn },
};

const initI18n = async () => {

    const locale = Localization.getLocales();

  i18n.use(initReactI18next).init({
    compatibilityJSON: "v4",
    resources,
    lng: locale[0].languageTag ?? "en-CL",
    fallbackLng: "en-US",
    interpolation: {
      escapeValue: false,
    },
  });
};

initI18n();

export default i18n;
