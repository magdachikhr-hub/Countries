import type { Country } from "../../types/country";
// import getNativeName from "../../utils/getNativeName";
import formatPopulation from "../../utils/formatPopulation.ts";
import { localize } from "../../utils/localize.ts";
import { useTranslation } from "react-i18next";
import { useLang } from "../../i18n/useLang.ts";
function CountryDetailedInfo({ countryInfo }: { countryInfo: Country }) {
  console.log(countryInfo);
  const { data } = countryInfo;
  const { t } = useTranslation(); // statikuri infostvis
  const lang = useLang(); // ara statikuri
  return (
    <>
      <div>
        <div>
          <img src={countryInfo.flag_url} alt={`${countryInfo.name} flag`} />
        </div>
        <div>
          <div>
            <div>
              <div>
                <h2>{localize(countryInfo, "official_name", lang)}</h2>

                <dl>
                  <div>
                    <dt>Native Name:</dt>
                    <dd>{countryInfo.name}</dd>
                  </div>
                  <div>
                    <dt>{t("country.population")} :</dt>
                    {/* <dd>{formatPopulation(data.population)}</dd> */}
                    <dd>{formatPopulation(countryInfo.population)}</dd>
                  </div>
                  <div>
                    <dt>{t("country.region")} :</dt>
                    <dd>{localize(countryInfo, "region", lang)}</dd>
                  </div>
                  <div>
                    <dt>Sub Region:</dt>
                    <dd>{localize(countryInfo, "subregion", lang)}</dd>
                  </div>
                  <div>
                    <dt>{t("country.capital")} :</dt>
                    <dd>{localize(countryInfo, "capital", lang)}</dd>
                  </div>
                </dl>
              </div>
              <dl>
                <div>
                  <dt>Top Level Domain:</dt>
                  <dd>.be</dd>
                </div>
                <div>
                  <dt>Currencies:</dt>
                  <dd>Euro</dd>
                </div>
                <div>
                  <dt>Languages:</dt>
                  <dd>Dutch, French, German</dd>
                </div>
              </dl>
            </div>
            <div>
              <p>Border Countries: </p>
              <div></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CountryDetailedInfo;
