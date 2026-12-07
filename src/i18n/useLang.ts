import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, type NavigateOptions } from "react-router-dom";
import { SUPPORTED_LANGUAGES, type Language } from "../types/language";

export function isLanguage(value: string | undefined): value is Language {
  return SUPPORTED_LANGUAGES.includes(value as Language);
}

export function useLang(): Language {
  const { i18n } = useTranslation();
  return isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : "ka";
}

// navigate("/profile") -> navigate("/ka/profile")
export function useLocalizedNavigate() {
  const navigate = useNavigate();
  const lang = useLang();

  return useCallback(
    (to: string, options?: NavigateOptions) =>
      navigate(`/${lang}${to}`, options),
    [navigate, lang]
  );
}
