import i18next from "i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next, useTranslation } from "react-i18next";
import ka from "./ka.json";
import en from "./en.json";

i18next
  .use(I18nextBrowserLanguageDetector)
  .use(initReactI18next)
  .init({
    lng: "ka",
    supportedLngs: ["en", "ka"],
    debug: true,
    fallbackLng: "ka",
    detection: {
      order: ["path", "localStorage", "navigator"],
      lookupFromPathIndex: 0,
      lookupLocalStorage: "lang",
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
    resources: {
      ka: {
        translation: ka,
      },
      en: {
        translation: en,
      },
    },
  });

i18next.on("languageChanged", (lng) => {
  document.documentElement.lang = i18next.language;
});

// i18next.changeLanguage("ka", (error, t) => {
//   if (error) console.log("smth ant right", error);
//   t("key");
// });

export default i18next;
