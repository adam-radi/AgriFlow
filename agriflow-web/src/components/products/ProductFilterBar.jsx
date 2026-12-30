import { useRef } from "react";
import { useTranslation } from "../../i18n/I18nContext";
import "./ProductFilterBar.css";

/**
 * ProductFilterBar — Barre de filtres compacte et moderne (60/30/10)
 * Conserve toutes les props et comportements de filtrage de ProductsPage.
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
        <section aria-label="Filtres de recherche du catalogue" className="af-filter-bar mb-4">
            <div className="af-filter-bar__panel">
                {/* ── Ligne principale unifiée : Recherche + Filtres + Tri ── */}
                <div className="af-filter-bar__main">
                    <form onSubmit={onSearchSubmit} className="af-filter-bar__search">
                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="af-filter-bar__search-icon"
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
                            className="af-filter-bar__input"
                            aria-label="Recherche textuelle dans le catalogue"
                        />

                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => {
                                    onSearchChange("");
                                    if (inputRef.current) inputRef.current.focus();
                                }}
                                className="af-filter-bar__clear"
                                title="Effacer la recherche"
                                aria-label="Effacer le texte recherché"
                            >
                                ✕
                            </button>
                        )}

                        <button type="submit" className="af-filter-bar__submit">
                            {t("catalog.searchBtn")}
                        </button>
                    </form>

                    <div className="af-filter-bar__controls">
                        {zoneOptions.length > 0 && (
                            <select
                                value={selectedZone}
                                onChange={(e) => onZoneChange(e.target.value)}
                                className="form-select af-filter-bar__select"
                                aria-label="Filtrer par région"
                            >
                                <option value="all">{t("catalog.allZones")}</option>
                                {zoneOptions.map((zone) => (
                                    <option key={zone} value={zone}>
                                        {zone}
                                    </option>
                                ))}
                            </select>
                        )}

                        <select
                            value={selectedPriceTier}
                            onChange={(e) => onPriceTierChange(e.target.value)}
                            className="form-select af-filter-bar__select"
                            aria-label="Filtrer par tarif"
                        >
                            {priceTiers.map((tier) => (
                                <option key={tier.value} value={tier.value}>
                                    {tier.label}
                                </option>
                            ))}
                        </select>

                        <select
                            id="catalog-sort-select"
                            value={sortBy}
                            onChange={(e) => onSortChange(e.target.value)}
                            className="form-select af-filter-bar__select"
                            aria-label="Trier les récoltes"
                        >
                            {sortOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* ── Barre inférieure discrète : comptage & reset ──────── */}
                <div className="af-filter-bar__meta">
                    <div className="af-filter-bar__chips">
                        <span className="af-filter-bar__count">
                            <strong>{filteredCount}</strong>{" "}
                            {filteredCount > 1 ? "récoltes disponibles" : "récolte disponible"}
                        </span>

                        {selectedZone !== "all" && (
                            <button
                                type="button"
                                className="af-filter-bar__active-chip"
                                onClick={() => onZoneChange("all")}
                            >
                                <span>{selectedZone}</span>
                                <span aria-hidden="true">✕</span>
                            </button>
                        )}

                        {selectedPriceTier !== "all" && (
                            <button
                                type="button"
                                className="af-filter-bar__active-chip"
                                onClick={() => onPriceTierChange("all")}
                            >
                                <span>
                                    {priceTiers.find((p) => p.value === selectedPriceTier)?.label}
                                </span>
                                <span aria-hidden="true">✕</span>
                            </button>
                        )}
                    </div>

                    {hasActiveFilters && (
                        <button
                            type="button"
                            className="af-filter-bar__reset"
                            onClick={onResetFilters}
                        >
                            Réinitialiser les filtres
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}
