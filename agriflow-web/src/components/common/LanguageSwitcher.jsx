import { SUPPORTED_LANGUAGES, useTranslation } from "../../i18n/I18nContext";

/**
 * LanguageSwitcher — Sélecteur déroulant propre FR / EN / AR (sans conflit Bootstrap form-select)
 */
export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useTranslation();

  return (
    <div
      className="position-relative d-inline-flex align-items-center"
      style={{
        backgroundColor: "var(--af-canvas, #F6F8F5)",
        border: "1px solid var(--af-border, #E2E9E3)",
        borderRadius: "999px",
        padding: compact ? "4px 10px" : "6px 12px",
        gap: "6px",
        flexShrink: 0,
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ color: "var(--af-green-700, #398565)", flexShrink: 0, pointerEvents: "none" }}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>

      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        aria-label="Choisir la langue"
        style={{
          appearance: "none",
          WebkitAppearance: "none",
          MozAppearance: "none",
          background: "transparent",
          border: "none",
          outline: "none",
          color: "var(--af-green-950, #15372F)",
          fontSize: compact ? "0.78rem" : "0.84rem",
          fontWeight: 700,
          paddingRight: "14px",
          cursor: "pointer",
          lineHeight: 1.2,
        }}
      >
        {SUPPORTED_LANGUAGES.map((item) => (
          <option key={item.code} value={item.code}>
            {compact ? item.short : `${item.short} · ${item.label}`}
          </option>
        ))}
      </select>

      <svg
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          position: "absolute",
          right: compact ? "9px" : "11px",
          color: "var(--af-ink-600, #68756E)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
