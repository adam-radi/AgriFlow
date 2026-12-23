import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { fetchProducts, setSearchQuery } from "../../features/products/productSlice";
import {
    selectAllProducts,
    selectProductsLoading,
    selectProductsError,
    selectProductsPagination,
    selectSearchQuery,
} from "../../features/products/productSelectors";
import ProductCard from "../../components/products/ProductCard";
import ProductFilterBar from "../../components/products/ProductFilterBar";
import { EmptyState, LoadingState, Button } from "../../components/common";
import { useTranslation } from "../../i18n/I18nContext";

/**
 * SkeletonCard — Placeholder d'attente sobre inspiré One UI
 */
function SkeletonCard() {
    return (
        <div
            className="rounded-4 p-3 h-100 d-flex flex-column"
            style={{
                backgroundColor: "var(--af-surface, #FFFFFF)",
                border: "1px solid var(--af-border, #E2E9E3)",
                minHeight: "360px",
            }}
        >
            <div
                className="rounded-3 mb-3"
                style={{
                    backgroundColor: "var(--af-canvas, #F6F8F5)",
                    height: "190px",
                    width: "100%",
                    animation: "pulse 1.5s infinite ease-in-out",
                }}
            />
            <div
                className="rounded-pill mb-2"
                style={{
                    backgroundColor: "var(--af-canvas, #F6F8F5)",
                    height: "14px",
                    width: "40%",
                }}
            />
            <div
                className="rounded-pill mb-3"
                style={{
                    backgroundColor: "var(--af-canvas, #F6F8F5)",
                    height: "20px",
                    width: "75%",
                }}
            />
            <div
                className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center"
                style={{ borderColor: "var(--af-border, #E2E9E3)" }}
            >
                <div
                    className="rounded-pill"
                    style={{
                        backgroundColor: "var(--af-canvas, #F6F8F5)",
                        height: "22px",
                        width: "45%",
                    }}
                />
                <div
                    className="rounded-circle"
                    style={{
                        backgroundColor: "var(--af-canvas, #F6F8F5)",
                        height: "32px",
                        width: "32px",
                    }}
                />
            </div>
        </div>
    );
}

/**
 * Helper d'extraction du prix unitaire d'un produit
 */
function getProductEffectivePrice(product) {
    if (!product) return 0;
    const quantities = product.quantities || [];
    if (quantities.length > 0 && quantities[0].price != null) {
        return parseFloat(quantities[0].price) || 0;
    }
    if (product.price != null) {
        return parseFloat(product.price) || 0;
    }
    if (product.base_price != null) {
        return parseFloat(product.base_price) || 0;
    }
    return 0;
}

/**
 * ProductsPage — Catalogue professionnel des récoltes B2B (Lot 13)
 * Navigation intuitive, filtres complets, design aéré Samsung One UI.
 */
export default function ProductsPage() {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const rawProducts = useSelector(selectAllProducts);
    const products = useMemo(() => rawProducts || [], [rawProducts]);
    const loading = useSelector(selectProductsLoading);
    const error = useSelector(selectProductsError);
    const pagination = useSelector(selectProductsPagination);
    const searchQuery = useSelector(selectSearchQuery);

    // États locaux des filtres
    const [localSearch, setLocalSearch] = useState(searchQuery || "");
    const [submittedSearch, setSubmittedSearch] = useState(searchQuery || "");
    const [selectedZone, setSelectedZone] = useState("all");
    const [selectedPriceTier, setSelectedPriceTier] = useState("all");
    const [sortBy, setSortBy] = useState("latest");
    const [page, setPage] = useState(1);

    // Chargement initial et synchronisation (annule les requêtes obsolètes)
    useEffect(() => {
        const promise = dispatch(
            fetchProducts({
                page,
                search: submittedSearch.trim() || undefined,
                zone: selectedZone !== "all" ? selectedZone : undefined,
            })
        );
        return () => {
            promise.abort();
        };
    }, [dispatch, page, submittedSearch, selectedZone]);

    // Extraction des bassins de production (zones) uniques
    const zoneOptions = useMemo(() => {
        const set = new Set();
        products.forEach((p) => {
            const z = p.farmer?.zone;
            if (z && typeof z === "string" && z.trim().length > 0) {
                set.add(z.trim());
            }
        });
        return Array.from(set).sort();
    }, [products]);

    // Soumission de recherche textuelle au backend (sans double requête)
    function handleSearchSubmit(e) {
        if (e && e.preventDefault) e.preventDefault();
        dispatch(setSearchQuery(localSearch));
        setSubmittedSearch(localSearch);
        setPage(1);
    }

    // Réinitialisation de l'ensemble des filtres
    function handleResetFilters() {
        setLocalSearch("");
        setSubmittedSearch("");
        setSelectedZone("all");
        setSelectedPriceTier("all");
        setSortBy("latest");
        setPage(1);
        dispatch(setSearchQuery(""));
    }

    // Filtrage et tri côté client sur les données reçues
    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        // 1. Filtre par bassin / région
        if (selectedZone && selectedZone !== "all") {
            result = result.filter(
                (p) => p.farmer?.zone && p.farmer.zone.toLowerCase() === selectedZone.toLowerCase()
            );
        }

        // 2. Filtre par gamme de prix (MAD)
        if (selectedPriceTier && selectedPriceTier !== "all") {
            result = result.filter((p) => {
                const price = getProductEffectivePrice(p);
                if (selectedPriceTier === "under_10") return price < 10;
                if (selectedPriceTier === "10_to_25") return price >= 10 && price <= 25;
                if (selectedPriceTier === "above_25") return price > 25;
                return true;
            });
        }

        // 3. Tri
        if (sortBy === "price_asc") {
            result.sort((a, b) => getProductEffectivePrice(a) - getProductEffectivePrice(b));
        } else if (sortBy === "price_desc") {
            result.sort((a, b) => getProductEffectivePrice(b) - getProductEffectivePrice(a));
        } else if (sortBy === "name_asc") {
            result.sort((a, b) => (a.name || "").localeCompare(b.name || "", "fr"));
        }

        return result;
    }, [products, selectedZone, selectedPriceTier, sortBy]);

    const hasActiveFilters =
        Boolean(localSearch.trim()) ||
        selectedZone !== "all" ||
        selectedPriceTier !== "all" ||
        sortBy !== "latest";

    return (
        <div
            className="af-catalog-page py-4 py-md-5"
            style={{
                backgroundColor: "var(--af-canvas, #F6F8F5)",
                minHeight: "calc(100vh - 88px)",
            }}
        >
            <Container>
                {/* ── 1. En-tête sobre style Samsung One UI ─────────────────── */}
                <header className="mb-4 text-center text-md-start">
                    <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2"
                        style={{
                            backgroundColor: "var(--af-green-100, #E8F2EC)",
                            color: "var(--af-green-950, #15372F)",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                        }}
                    >
                        <span>🇲🇦</span> {t("catalog.eyebrow")}
                    </div>

                    <h1
                        className="fw-bold mb-2"
                        style={{
                            color: "var(--af-green-950, #15372F)",
                            fontSize: "clamp(1.9rem, 3.2vw, 2.7rem)",
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        {t("catalog.title")}
                    </h1>

                    <p
                        className="mb-0 text-muted"
                        style={{
                            fontSize: "1.02rem",
                            maxWidth: "720px",
                            lineHeight: 1.6,
                        }}
                    >
                        {t("catalog.subtitle")}
                    </p>
                </header>

                {/* ── 2. Barre d'outils, Recherche et Filtres ───────────────── */}
                <ProductFilterBar
                    searchQuery={localSearch}
                    onSearchChange={setLocalSearch}
                    onSearchSubmit={handleSearchSubmit}
                    selectedZone={selectedZone}
                    onZoneChange={setSelectedZone}
                    zoneOptions={zoneOptions}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                    selectedPriceTier={selectedPriceTier}
                    onPriceTierChange={setSelectedPriceTier}
                    onResetFilters={handleResetFilters}
                    totalCount={products.length}
                    filteredCount={filteredAndSortedProducts.length}
                    hasActiveFilters={hasActiveFilters}
                />

                {/* ── 3. Alerte d'erreur éventuelle ─────────────────────────── */}
                {error && !loading && (
                    <Alert
                        variant="danger"
                        className="rounded-4 mb-4 shadow-sm d-flex align-items-center justify-content-between"
                        style={{ borderColor: "#FED7AA" }}
                    >
                        <div>
                            <strong>Erreur de synchronisation :</strong>{" "}
                            {typeof error === "string" ? error : error?.message || "Impossible de charger les récoltes pour le moment."}
                        </div>
                        <Button
                            variant="secondary"
                            size="sm"
                            pill
                            onClick={() => dispatch(fetchProducts({ page: 1, search: localSearch.trim() || undefined }))}
                        >
                            Réessayer
                        </Button>
                    </Alert>
                )}

                {/* ── 4. Grille des Produits / États ────────────────────────── */}
                {loading && products.length === 0 ? (
                    <Row className="g-4">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <Col key={i} xs={12} sm={6} md={4} lg={3}>
                                <SkeletonCard />
                            </Col>
                        ))}
                    </Row>
                ) : filteredAndSortedProducts.length === 0 ? (
                    <div className="py-5">
                        <EmptyState
                            icon="🌾"
                            title="Aucune récolte ne correspond à vos critères"
                            description={
                                hasActiveFilters
                                    ? "Essayez d'élargir votre recherche en retirant certains filtres de prix ou de région."
                                    : "Les producteurs partenaires mettent à jour leurs disponibilités au rythme des récoltes."
                            }
                            action={
                                hasActiveFilters ? (
                                    <Button
                                        variant="secondary"
                                        pill
                                        onClick={handleResetFilters}
                                    >
                                        Réinitialiser tous les filtres
                                    </Button>
                                ) : (
                                    <Button
                                        variant="primary"
                                        pill
                                        onClick={() => dispatch(fetchProducts({ page: 1 }))}
                                    >
                                        Actualiser le catalogue
                                    </Button>
                                )
                            }
                        />
                    </div>
                ) : (
                    <>
                        <Row className="g-4">
                            {filteredAndSortedProducts.map((product) => (
                                <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
                                    <ProductCard product={product} />
                                </Col>
                            ))}
                        </Row>

                        {/* ── 5. Pagination Redux ───────────────────────────── */}
                        {!loading && pagination && pagination.totalPages > 1 && (
                            <nav
                                className="mt-5 d-flex justify-content-center align-items-center gap-2 flex-wrap"
                                aria-label="Pagination du catalogue"
                            >
                                <Button
                                    variant="outline"
                                    pill
                                    size="sm"
                                    disabled={page <= 1}
                                    onClick={() => {
                                        setPage((p) => Math.max(1, p - 1));
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                    }}
                                >
                                    {t("catalog.prevPage")}
                                </Button>

                                <div className="d-flex align-items-center gap-1 mx-2">
                                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            className="btn btn-sm rounded-pill px-3 fw-bold"
                                            style={{
                                                backgroundColor: page === n ? "var(--af-green-950, #15372F)" : "transparent",
                                                color: page === n ? "#FFFFFF" : "var(--af-ink-600, #68756E)",
                                                border: page === n ? "none" : "1px solid var(--af-border, #E2E9E3)",
                                                minWidth: "38px",
                                            }}
                                            onClick={() => {
                                                setPage(n);
                                                window.scrollTo({ top: 0, behavior: "smooth" });
                                            }}
                                        >
                                            {n}
                                        </button>
                                    ))}
                                </div>

                                <Button
                                    variant="outline"
                                    pill
                                    size="sm"
                                    disabled={page >= pagination.totalPages}
                                    onClick={() => {
                                        setPage((p) => Math.min(pagination.totalPages, p + 1));
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                    }}
                                >
                                    {t("catalog.nextPage")}
                                </Button>
                            </nav>
                        )}
                    </>
                )}
            </Container>
        </div>
    );
}
