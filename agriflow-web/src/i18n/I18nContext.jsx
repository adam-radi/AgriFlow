import { createContext, useContext, useState, useEffect, useCallback } from "react";
import fr from "./translations/fr";
import en from "./translations/en";
import ar from "./translations/ar";

const DICTIONARIES = { fr, en, ar };

export const SUPPORTED_LANGUAGES = [
  { code: "fr", label: "Français", short: "FR", dir: "ltr" },
  { code: "en", label: "English", short: "EN", dir: "ltr" },
  { code: "ar", label: "العربية", short: "AR", dir: "rtl" },
];

const STORAGE_KEY = "agriflow_lang";

const I18nContext = createContext({
  lang: "fr",
  dir: "ltr",
  setLang: () => {},
  t: (key) => key,
});

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && DICTIONARIES[saved]) return saved;
    } catch {
      // ignore storage errors
    }
    return "fr";
  });

  const currentMeta = SUPPORTED_LANGUAGES.find((l) => l.code === lang) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    document.documentElement.lang = currentMeta.code;
    document.documentElement.dir = currentMeta.dir;
    try {
      localStorage.setItem(STORAGE_KEY, currentMeta.code);
    } catch {
      // ignore storage errors
    }
  }, [currentMeta]);

  const setLang = useCallback((nextLang) => {
    if (DICTIONARIES[nextLang]) {
      setLangState(nextLang);
    }
  }, []);

  const t = useCallback(
    (key, fallback) => {
      const dict = DICTIONARIES[lang] || fr;
      const value = getNestedValue(dict, key);
      if (value !== undefined) return value;
      const frValue = getNestedValue(fr, key);
      if (frValue !== undefined) return frValue;
      return fallback !== undefined ? fallback : key;
    },
    [lang]
  );

  return (
    <I18nContext.Provider value={{ lang, dir: currentMeta.dir, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  return useContext(I18nContext);
}
