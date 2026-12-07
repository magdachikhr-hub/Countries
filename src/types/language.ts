export const SUPPORTED_LANGUAGES = ["ka", "en"] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number]; // "ka" | "en"

export const DEFAULT_LANGUAGE: Language = "ka";

export function isLanguage(value: unknown): value is Language {
  return SUPPORTED_LANGUAGES.includes(value as Language);
}
