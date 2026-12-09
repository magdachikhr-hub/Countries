import { Link } from "react-router-dom";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import { useThemeContext } from "../../context/ThemeContext";

const languages = [
  { code: "ka", label: "ka" },
  { code: "en", label: "eng" },
];

function Header() {
  const { t } = useTranslation();
  const { theme, setTheme } = useThemeContext();

  function handleChangeTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }
  return (
    <>
      <nav>
        <div className="dark:bg-black flex w-[50%] justify-between h-20 items-center">
          <Link to="/">{t("header.home")}</Link>
          <Link to="/register">{t("header.register")}</Link>
          <Link to="/login">{t("header.login")}</Link>
          <Link to="/login">{t("header.connect")}</Link>

          {languages.map((lang) => (
            <button
              key={lang.code}
              className={`cursor-pointer underline ${
                i18next.language === lang.code
                  ? "text-blue-500 font-bold"
                  : "text-gray-500"
              }`}
              onClick={() => i18next.changeLanguage(lang.code)}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </nav>

      <button onClick={handleChangeTheme}>Change theme: {theme}</button>
    </>
  );
}

export default Header;
