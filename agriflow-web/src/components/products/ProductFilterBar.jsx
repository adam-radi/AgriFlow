import { useRef } from "react";
import { Badge, Button } from "../common";
import { useTranslation } from "../../i18n/I18nContext";

const SORT_OPTIONS = [
    { value: "latest", label: "Plus récents d'abord" },
    { value: "price_asc", label: "Prix croissant (MAD)" },
    { value: "price_desc", label: "Prix décroissant (MAD)" },
    { value: "name_asc", label: "Nom du produit (A à Z)" },
];

const PRICE_TIERS = [
    { value: "all", label: "Tous les prix" },
    { value: "under_10", label: "< 10 MAD" },
    { value: "10_to_25", label: "10 – 25 MAD" },
    { value: "above_25", label: "> 25 MAD" },
];

/**
 * ProductFilterBar — Filtre interactif ultra-moderne pour le catalogue B2B (Lot 13 / Refonte)
 * Recherche unifiée flottante, chips de terroirs cliquables en 1 clic, segments de prix et tri rapide.
 */
export default function ProductFilterBar({
    searchQuery = "",
    onSearchChange,
    onSearchSubmit,
    selectedZone = "all",
    onZoneChange,
    zoneOptions = [],
    sortBy = "latest",
    onSortChange,
    selectedPriceTier = "all",
    onPriceTierChange,
    onResetFilters,
    totalCount = 0,
    filteredCount = 0,
    hasActiveFilters = false,
}) {
    const { t } = useTranslation();
    const inputRef = useRef(null);

    const sortOptions = [
        { value: "latest", label: t("catalog.sortLatest") },
        { value: "price_asc", label: t("catalog.sortPriceAsc") },
        { value: "price_desc", label: t("catalog.sortPriceDesc") },
        { value: "name_asc", label: t("catalog.sortNameAsc") },
    ];

    const priceTiers = [
        { value: "all", label: t("catalog.priceAll") },
        { value: "under_10", label: t("catalog.priceUnder10") },
        { value: "10_to_25", label: t("catalog.price10to25") },
        { value: "above_25", label: t("catalog.priceAbove25") },
    ];

    return (
        <section
            aria-label="Filtres de recherche du catalogue"
            className="mb-4"
        >
            {/* ── 1. Panneau Principal du Filtre Ultra-Moderne ────────────── */}
            <div
                className="p-3 p-md-4 rounded-4"
                style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid var(--af-border, #E2E9E3)",
                    boxShadow: "0 6px 24px rgba(21, 55, 47, 0.05)",
                }}
            >
                {/* ── Ligne 1 : Barre de Recherche + Sélecteur de Tri ────── */}
                <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-3 mb-3">
                    {/* Recherche Unifiée Flottante */}
                    <form
                        onSubmit={onSearchSubmit}
                        className="flex-grow-1 position-relative d-flex align-items-center"
                        style={{
                            backgroundColor: "var(--af-canvas, #F6F8F5)",
                            borderRadius: "999px",
                            border: "1px solid var(--af-border, #E2E9E3)",
                            padding: "4px 6px 4px 18px",
                            transition: "all 0.2s ease",
                        }}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ color: "#7B8E83", flexShrink: 0, marginRight: "10px" }}
                            aria-hidden="true"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>

                        <input
                            ref={inputRef}
                            type="search"
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder={t("catalog.searchPlaceholder")}
                            className="w-100 border-0 bg-transparent"
                            style={{
                                outline: "none",
                                fontSize: "0.95rem",
                                color: "var(--af-green-950, #15372F)",
                                padding: "8px 0",
                                minWidth: 0,
                            }}
                            aria-label="Recherche textuelle dans le catalogue"
                        />

                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => {
                                    onSearchChange("");
                                    if (inputRef.current) inputRef.current.focus();
                                }}
                                className="btn btn-sm btn-link p-0 text-muted me-2"
                                style={{ textDecoration: "none", fontSize: "1.1rem", lineHeight: 1 }}
                                title="Effacer la recherche"
                                aria-label="Effacer le texte recherché"
                            >
                                ✕
                            </button>
                        )}

                        <button
                            type="submit"
                            className="btn rounded-pill px-3 px-sm-4 py-2 fw-semibold"
                            style={{
                                backgroundColor: "var(--af-green-950, #15372F)",
                                color: "#FFFFFF",
                                fontSize: "0.85rem",
                                border: "none",
                                whiteSpace: "nowrap",
                                flexShrink: 0,
                            }}
                        >
                            {t("catalog.searchBtn")}
                        </button>
                    </form>

                    {/* Sélecteur de Tri Moderne */}
                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                        <label
                            htmlFor="catalog-sort-select"
                            className="small text-muted fw-semibold text-nowrap d-none d-sm-inline"
                        >
                            {t("catalog.sortBy")}
                        </label>
                        <select
                            id="catalog-sort-select"
                            value={sortBy}
                            onChange={(e) => onSortChange(e.target.value)}
                            className="form-select rounded-pill"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "0.88rem",
                                fontWeight: 600,
                                padding: "8px 36px 8px 16px",
                                minWidth: "190px",
                                cursor: "pointer",
                            }}
                        >
                            {sortOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* ── Ligne 2 : Chips Interactifs de Régions / Terroirs (1 Clic) ── */}
                {zoneOptions.length > 0 && (
                    <div className="pt-2 mb-3">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                            <span
                                className="small fw-bold text-uppercase"
                                style={{
                                    fontSize: "0.72rem",
                                    color: "var(--af-green-700, #398565)",
                                    letterSpacing: "0.06em",
                                }}
                            >
                                Bassins de production &amp; Terroirs :
                            </span>
                        </div>

                        <div className="d-flex flex-wrap gap-2">
                            {/* Option Toutes les régions */}
                            <button
                                type="button"
                                className="btn btn-sm rounded-pill transition-all"
                                style={{
                                    backgroundColor: selectedZone === "all" ? "var(--af-green-950, #15372F)" : "#FFFFFF",
                                    color: selectedZone === "all" ? "#FFFFFF" : "var(--af-green-900, #194638)",
                                    border: `1px solid ${selectedZone === "all" ? "var(--af-green-950, #15372F)" : "var(--af-border, #E2E9E3)"}`,
                                    fontSize: "0.82rem",
                                    fontWeight: selectedZone === "all" ? 700 : 500,
                                    padding: "5px 14px",
                                }}
                                onClick={() => onZoneChange("all")}
                            >
                                Toutes les régions
                            </button>

                            {/* Chaque région sous forme de chip interactif */}
                            {zoneOptions.map((zone) => {
                                const isSelected = selectedZone.toLowerCase() === zone.toLowerCase();
                                return (
                                    <button
                                        key={zone}
                                        type="button"
                                        className="btn btn-sm rounded-pill transition-all"
                                        style={{
                                            backgroundColor: isSelected ? "var(--af-green-950, #15372F)" : "#FFFFFF",
                                            color: isSelected ? "#FFFFFF" : "var(--af-green-900, #194638)",
                                            border: `1px solid ${isSelected ? "var(--af-green-950, #15372F)" : "var(--af-border, #E2E9E3)"}`,
                                            fontSize: "0.82rem",
                                            fontWeight: isSelected ? 700 : 500,
                                            padding: "5px 14px",
                                        }}
                                        onClick={() => onZoneChange(isSelected ? "all" : zone)}
                                    >
                                        {zone}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* ── Ligne 3 : Segments de Prix + Compteur Résultats & Reset ── */}
                <div
                    className="pt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-3"
                    style={{ borderColor: "var(--af-border, #E2E9E3)" }}
                >
                    {/* Filtre par Gamme de Prix (Segmented Control) */}
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                        <span className="small text-muted fw-semibold me-1" style={{ fontSize: "0.8rem" }}>
                            Tarifs :
                        </span>
                        <div
                            className="d-inline-flex flex-wrap gap-1 rounded-4 p-1"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                            }}
                        >
                            {PRICE_TIERS.map((tier) => {
                                const isSelected = selectedPriceTier === tier.value;
                                return (
                                    <button
                                        key={tier.value}
                                        type="button"
                                        className="btn btn-sm rounded-pill px-3 py-1 transition-all"
                                        style={{
                                            backgroundColor: isSelected ? "var(--af-green-950, #15372F)" : "transparent",
                                            color: isSelected ? "#FFFFFF" : "var(--af-ink-600, #68756E)",
                                            fontSize: "0.78rem",
                                            fontWeight: isSelected ? 700 : 550,
                                            border: "none",
                                        }}
                                        onClick={() => onPriceTierChange(tier.value)}
                                    >
                                        {tier.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Compteur & Réinitialisation */}
                    <div className="d-flex align-items-center gap-2">
                        <span className="small fw-semibold text-muted">
                            {filteredCount} {filteredCount > 1 ? "récoltes trouvées" : "récolte trouvée"}
                        </span>

                        {hasActiveFilters && (
                            <button
                                type="button"
                                className="btn btn-sm rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
                                style={{
                                    backgroundColor: "#FFF2F0",
                                    color: "#B42318",
                                    border: "1px solid #FECDCA",
                                    fontSize: "0.78rem",
                                    fontWeight: 600,
                                }}
                                onClick={onResetFilters}
                            >
                                <span>✕</span>
                                <span>Réinitialiser les filtres</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
