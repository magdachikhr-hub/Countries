import type { CountryData } from "./countryData";

export interface Country {
  id: string;
  alpha_2: string;
  alpha_3: string;
  name: string;
  official_name: string | null;
  capital: string;
  flag_url: string;
  region: string;
  subregion: string;
  population: number;
  data: CountryData;
  name_ka?: string | null;
  official_name_ka?: string | null;
  capital_ka?: string | null;
  region_ka: string | null;
  subregion_ka: string | null;
}
