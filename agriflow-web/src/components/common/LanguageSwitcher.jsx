import { SUPPORTED_LANGUAGES, useTranslation } from "../../i18n/I18nContext";

/**
 * LanguageSwitcher — Sélecteur de langue FR / EN / AR (RTL supporté)
 */
export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useTranslation();

  return (
    <div
      className="d-inline-flex align-items-center rounded-pill p-1"
      role="group"
      aria-label="Sélecteur de langue"
      style={{
        backgroundColor: "var(--af-canvas, #F6F8F5)",
        border: "1px solid var(--af-border, #E2E9E3)",
        gap: "2px",
        flexShrink: 0,
      }}
    >
      {SUPPORTED_LANGUAGES.map((item) => {
        const isActive = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            title={item.label}
            aria-pressed={isActive}
            className="btn btn-sm rounded-pill border-0 transition-all"
            style={{
              padding: compact ? "2px 8px" : "3px 10px",
              fontSize: compact ? "0.72rem" : "0.76rem",
              fontWeight: isActive ? 700 : 600,
              backgroundColor: isActive ? "var(--af-green-950, #15372F)" : "transparent",
              color: isActive ? "#FFFFFF" : "var(--af-ink-600, #68756E)",
              lineHeight: 1.4,
              cursor: "pointer",
            }}
          >
            {item.short}
          </button>
        );
      })}
    </div>
  );
}
