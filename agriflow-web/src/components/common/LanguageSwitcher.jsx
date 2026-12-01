import { SUPPORTED_LANGUAGES, useTranslation } from "../../i18n/I18nContext";

/**
 * LanguageSwitcher — Sélecteur déroulant de langue FR / EN / AR (RTL supporté)
 */
export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useTranslation();

  return (
    <select
      value={lang}
      onChange={(e) => setLang(e.target.value)}
      aria-label="Choisir la langue"
      className="form-select rounded-pill border-0"
      style={{
        backgroundColor: "var(--af-canvas, #F6F8F5)",
        color: "var(--af-green-950, #15372F)",
        fontSize: compact ? "0.78rem" : "0.84rem",
        fontWeight: 700,
        padding: compact ? "4px 26px 4px 10px" : "6px 30px 6px 12px",
        width: "auto",
        minWidth: compact ? "74px" : "110px",
        cursor: "pointer",
        border: "1px solid var(--af-border, #E2E9E3)",
        lineHeight: 1.3,
      }}
    >
      {SUPPORTED_LANGUAGES.map((item) => (
        <option key={item.code} value={item.code}>
          {compact ? item.short : `${item.short} · ${item.label}`}
        </option>
      ))}
    </select>
  );
}
