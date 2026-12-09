import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/I18nContext";

/**
 * ProductCard — Carte produit B2B AgriFlow
 *
 * Affiche les informations essentielles d'un lot agricole.
 * Positionnement : vente en quantité professionnelle (caisses, palettes, lots).
 * Design Samsung One UI : sobre, aéré, hiérarchie claire.
 */

// Fallback : image caisse de fruits/légumes en contexte B2B
const FALLBACK_IMG =
    "https://images.unsplash.com/photo-1582515073490-39981397c445?w=600&q=75";

export default function ProductCard({ product }) {
    if (!product) return null;

    const { t } = useTranslation();

    const farmerName =
        product.farmer?.name ??
        (typeof product.farmer_name === "string" ? product.farmer_name : null) ??
        t("common.notSpecified");

    const farmerZone = product.farmer?.zone ?? null;

    const categoryLabel =
        (typeof product.category === "object"
            ? product.category?.name
            : product.category) ??
        product.variety ??
        null;

    // ── Prix ────────────────────────────────────────────────────────────
    const quantities = product.quantities ?? [];
    let displayPrice = null;
    let priceUnit = "unité";

    if (quantities.length > 0) {
        displayPrice = parseFloat(quantities[0].price).toFixed(2);
        priceUnit = quantities[0].label ?? "lot";
    } else if (product.price != null) {
        displayPrice = parseFloat(product.price).toFixed(2);
        priceUnit = "kg";
    } else if (product.base_price != null) {
        displayPrice = parseFloat(product.base_price).toFixed(2);
        priceUnit = "kg";
    }

    const isAvailable = product.is_available !== false;

    return (
        <Link
            to={`/products/${product.id}`}
            className="text-decoration-none d-block h-100"
            id={`product-card-${product.id}`}
            style={{ color: "inherit" }}
            aria-label={`Voir le produit ${product.name}`}
        >
            <article
                className="h-100 d-flex flex-column af-pc-card"
                style={{
                    backgroundColor: "var(--af-surface, #FFFFFF)",
                    borderRadius: "20px",
                    border: "1px solid var(--af-border, #E2E9E3)",
                    overflow: "hidden",
                    transition: "box-shadow 200ms ease, transform 200ms ease",
                    cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(21,55,47,0.12)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                }}
            >
                {/* ── Photo + badges ──────────────────────────────────── */}
                <div
                    className="af-pc-media"
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "200px",
                        overflow: "hidden",
                        backgroundColor: "var(--af-green-100, #E8F2EC)",
                        flexShrink: 0,
                    }}
                >
                    <img
                        className="af-pc-img"
                        src={product.image ?? FALLBACK_IMG}
                        alt={product.name ?? "Produit agricole"}
                        loading="lazy"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                        }}
                        onError={(e) => {
                            e.target.src = FALLBACK_IMG;
                        }}
                    />

                    {/* Badges superposés */}
                    <div
                        style={{
                            position: "absolute",
                            top: "10px",
                            left: "10px",
                            right: "10px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: "6px",
                        }}
                    >
                        {/* Zone / terroir */}
                        {farmerZone && (
                            <span
                                style={{
                                    backgroundColor: "rgba(21,55,47,0.75)",
                                    backdropFilter: "blur(6px)",
                                    color: "#FFFFFF",
                                    fontSize: "0.7rem",
                                    fontWeight: 600,
                                    padding: "3px 10px",
                                    borderRadius: "999px",
                                    letterSpacing: "0.01em",
                                    maxWidth: "55%",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                📍 {farmerZone}
                            </span>
                        )}

                        {/* Disponibilité */}
                        <span
                            style={{
                                backgroundColor: isAvailable
                                    ? "rgba(36,122,80,0.88)"
                                    : "rgba(190,60,60,0.88)",
                                backdropFilter: "blur(6px)",
                                color: "#FFFFFF",
                                fontSize: "0.68rem",
                                fontWeight: 600,
                                padding: "3px 9px",
                                borderRadius: "999px",
                                flexShrink: 0,
                            }}
                        >
                            {isAvailable ? "Disponible" : "Épuisé"}
                        </span>
                    </div>
                </div>

                {/* ── Contenu texte ────────────────────────────────────── */}
                <div className="p-3 d-flex flex-column flex-grow-1 af-pc-content">
                    {/* Catégorie */}
                    {categoryLabel && (
                        <span
                            className="af-pc-category"
                            style={{
                                fontSize: "0.68rem",
                                fontWeight: 700,
                                color: "var(--af-green-600, #398565)",
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                                display: "block",
                                marginBottom: "4px",
                            }}
                        >
                            {categoryLabel}
                        </span>
                    )}

                    {/* Nom du produit */}
                    <h3
                        className="af-pc-title"
                        style={{
                            fontSize: "1.05rem",
                            fontWeight: 700,
                            color: "var(--af-green-950, #15372F)",
                            lineHeight: 1.3,
                            margin: "0 0 6px",
                            letterSpacing: "-0.01em",
                        }}
                    >
                        {product.name}
                    </h3>

                    {/* Description courte */}
                    {product.description && (
                        <p
                            className="af-pc-desc"
                            style={{
                                fontSize: "0.82rem",
                                color: "var(--af-ink-600, #68756E)",
                                lineHeight: 1.5,
                                margin: "0 0 12px",
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                flexGrow: 1,
                            }}
                        >
                            {product.description}
                        </p>
                    )}

                    {/* ── Pied de carte : prix + exploitant ───────────── */}
                    <div
                        className="af-pc-footer"
                        style={{
                            borderTop: "1px solid var(--af-border, #E2E9E3)",
                            paddingTop: "10px",
                            marginTop: "auto",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-end",
                            gap: "8px",
                        }}
                    >
                        <div className="af-pc-price-left" style={{ minWidth: 0 }}>
                            {/* Exploitant */}
                            <span
                                className="af-pc-farmer"
                                style={{
                                    fontSize: "0.72rem",
                                    color: "var(--af-ink-600, #68756E)",
                                    display: "block",
                                    marginBottom: "2px",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                {farmerName}
                            </span>

                            {/* Prix */}
                            <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                                <span
                                    className="af-pc-price"
                                    style={{
                                        fontSize: "1.18rem",
                                        fontWeight: 800,
                                        color: "var(--af-green-900, #194638)",
                                        letterSpacing: "-0.02em",
                                    }}
                                >
                                    {displayPrice ? `${displayPrice} MAD` : "Sur devis"}
                                </span>
                                {displayPrice && (
                                    <span
                                        className="af-pc-unit"
                                        style={{
                                            fontSize: "0.72rem",
                                            color: "var(--af-ink-600, #68756E)",
                                            fontWeight: 500,
                                        }}
                                    >
                                        / {priceUnit}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Flèche */}
                        <span
                            className="af-pc-arrow"
                            style={{
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                backgroundColor: "var(--af-green-100, #E8F2EC)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "var(--af-green-900, #194638)",
                                fontSize: "0.9rem",
                                flexShrink: 0,
                            }}
                        >
                            →
                        </span>
                    </div>
                </div>
            </article>
        </Link>
    );
}
