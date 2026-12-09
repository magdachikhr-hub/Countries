import type { Country } from "../types/country";
// import type { Language } from "../i18n";

type LocalizedField =
  | "name"
  | "official_name"
  | "capital"
  | "region"
  | "subregion";

export function localize(
  country: Country,
  field: LocalizedField,
  lang: any //language
): string {
  const base = country[field] ?? "";
  if (lang === "en") return base;

  const translated = country[`${field}_ka` as const];
  return translated || base; // ქართული თარგმანი თუ არ არის, ინგლისურს აჩვენებს
}
