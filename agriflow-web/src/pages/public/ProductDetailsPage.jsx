import { useEffect, useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Alert } from "react-bootstrap";
import {
    fetchProductById,
    fetchProducts,
    clearSelectedProduct,
} from "../../features/products/productSlice";
import {
    selectSelectedProduct,
    selectProductsLoading,
    selectProductsError,
    selectAllProducts,
} from "../../features/products/productSelectors";
import { addToCart } from "../../features/orders/cartSlice";

import {
    ProductGallery,
    ProductProducerCard,
    ProductSpecsTable,
    ProductInquiryModal,
    ProductCard,
} from "../../components/products";
import {
    Badge,
    Button,
    LoadingState,
    EmptyState,
    ErrorState,
} from "../../components/common";

/**
 * ProductDetailsPage — Fiche descriptive professionnelle d'un lot agricole (Lot 13)
 * Présentation aérée, concise et visuelle, adaptée aux acheteurs B2B.
 */
export default function ProductDetailsPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const product = useSelector(selectSelectedProduct);
    const allProducts = useSelector(selectAllProducts);
    const loading = useSelector(selectProductsLoading);
    const error = useSelector(selectProductsError);
    const { isAuthenticated } = useSelector((state) => state.auth);

    // États locaux
    const [selectedQtyId, setSelectedQtyId] = useState(null);
    const [packQty, setPackQty] = useState(1);
    const [showInquiryModal, setShowInquiryModal] = useState(false);
    const [cartSuccess, setCartSuccess] = useState(false);

    // Chargement de la fiche produit par son identifiant
    useEffect(() => {
        const promise = dispatch(fetchProductById(id));
        return () => {
            promise.abort();
            dispatch(clearSelectedProduct());
        };
    }, [dispatch, id]);

    // Chargement des autres produits pour alimenter les récoltes similaires
    useEffect(() => {
        if (!allProducts || allProducts.length === 0) {
            dispatch(fetchProducts({ page: 1 }));
        }
    }, [dispatch, allProducts]);

    // Détermination du conditionnement sélectionné
    const quantities = product?.quantities || [];
    const selectedQty =
        quantities.find((q) => q.id === selectedQtyId) ||
        quantities[0] ||
        null;

    const firstHarvest = product?.harvests?.[0] || null;
    const isAvailable = product?.is_available !== false;

    // Calcul du prix unitaire affiché
    let unitPrice = null;
    let unitLabel = "l'unité";

    if (selectedQty) {
        unitPrice = parseFloat(selectedQty.price);
        unitLabel = `Pack ${selectedQty.label} kg`;
    } else if (product?.price != null) {
        unitPrice = parseFloat(product.price);
        unitLabel = "kg";
    } else if (product?.base_price != null) {
        unitPrice = parseFloat(product.base_price);
        unitLabel = "kg";
    }

    // Récoltes similaires (même terroir ou même producteur, en excluant le produit courant)
    const relatedProducts = useMemo(() => {
        if (!product || !Array.isArray(allProducts) || allProducts.length === 0) return [];
        const others = allProducts.filter((p) => String(p.id) !== String(product.id));

        const sameZoneOrFarmer = others.filter(
            (p) =>
                (product.farmer?.zone && p.farmer?.zone === product.farmer?.zone) ||
                (product.farmer?.id && p.farmer?.id === product.farmer?.id)
        );

        if (sameZoneOrFarmer.length >= 3) {
            return sameZoneOrFarmer.slice(0, 4);
        }
        return others.slice(0, 4);
    }, [product, allProducts]);

    // Gestion de l'ajout au panier
    const handleAddToCart = () => {
        if (!selectedQty || !firstHarvest) return;
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        dispatch(
            addToCart({
                harvest_id: firstHarvest.id,
                quantity_standard_id: selectedQty.id,
                quantity: packQty,
            })
        );
        setCartSuccess(true);
        setTimeout(() => setCartSuccess(false), 4000);
    };

    const handleRetry = () => {
        dispatch(fetchProductById(id));
    };

    // ─── ÉTATS DE CHARGEMENT ET ERREURS ──────────────────────────────────────────

    if (loading && !product) {
        return (
            <div
                className="py-5"
                style={{ backgroundColor: "var(--af-canvas, #F6F8F5)", minHeight: "calc(100vh - 88px)" }}
            >
                <Container className="py-5">
                    <LoadingState message="Chargement des caractéristiques du lot..." />
                </Container>
            </div>
        );
    }

    if (error && !product) {
        return (
            <div
                className="py-5"
                style={{ backgroundColor: "var(--af-canvas, #F6F8F5)", minHeight: "calc(100vh - 88px)" }}
            >
                <Container className="py-5">
                    <ErrorState
                        title="Produit introuvable"
                        message={typeof error === "string" ? error : "La récolte demandée n'est plus répertoriée ou a été retirée du catalogue."}
                        onRetry={handleRetry}
                        retryLabel="Réessayer"
                    />
                    <div className="text-center mt-4">
                        <Button as={Link} to="/products" variant="secondary" pill>
                            ← Retour au catalogue
                        </Button>
                    </div>
                </Container>
            </div>
        );
    }

    if (!product) {
        return (
            <div
                className="py-5"
                style={{ backgroundColor: "var(--af-canvas, #F6F8F5)", minHeight: "calc(100vh - 88px)" }}
            >
                <Container className="py-5">
                    <EmptyState
                        title="Récolte non disponible"
                        description="Cette référence n'existe pas ou n'est plus accessible."
                        action={
                            <Button as={Link} to="/products" variant="primary" pill>
                                Découvrir les récoltes actives
                            </Button>
                        }
                    />
                </Container>
            </div>
        );
    }

    // ─── RENDU PRINCIPAL DE LA PAGE PRODUIT ──────────────────────────────────────

    const farmerZone = product.farmer?.zone || "Maroc";
    const farmerName = product.farmer?.company_name || product.farmer?.name || "Exploitant partenaire";
    const categoryName = (typeof product.category === "object" ? product.category?.name : product.category) || product.variety || "Récolte";

    return (
        <div
            className="af-product-details-page pb-5"
            style={{
                backgroundColor: "var(--af-canvas, #F6F8F5)",
                minHeight: "calc(100vh - 88px)",
            }}
        >
            <Container className="pt-4">
                {/* ── A. Fil d'Ariane sobre ─────────────────────────────────── */}
                <nav aria-label="Fil d'Ariane" className="mb-4">
                    <ol className="breadcrumb mb-0 align-items-center" style={{ fontSize: "0.85rem" }}>
                        <li className="breadcrumb-item">
                            <Link to="/" className="text-decoration-none text-muted">
                                Accueil
                            </Link>
                        </li>
                        <li className="breadcrumb-item">
                            <Link to="/products" className="text-decoration-none text-muted">
                                Catalogue
                            </Link>
                        </li>
                        <li className="breadcrumb-item active text-dark fw-semibold" aria-current="page">
                            {product.name}
                        </li>
                    </ol>
                </nav>

                {/* Notification d'ajout au panier */}
                {cartSuccess && (
                    <Alert
                        variant="success"
                        className="rounded-4 mb-4 shadow-sm d-flex align-items-center justify-content-between"
                        style={{ backgroundColor: "var(--af-green-50, #F4F9F6)", borderColor: "var(--af-green-200, #C4DFD1)" }}
                    >
                        <div className="d-flex align-items-center gap-2">
                            <span>✅</span>
                            <span className="fw-semibold text-dark">
                                Lot ajouté à votre panier d'approvisionnement avec succès !
                            </span>
                        </div>
                        <Button as={Link} to="/client/cart" variant="primary" pill size="sm">
                            Voir mon panier →
                        </Button>
                    </Alert>
                )}

                {/* ── B. En-tête produit & Galerie ─────────────────────────── */}
                <Row className="g-4 mb-5">
                    {/* Colonne visuels */}
                    <Col xs={12} lg={6}>
                        <ProductGallery
                            primaryImage={product.image || product.image_url}
                            productName={product.name}
                            isAvailable={isAvailable}
                            zone={farmerZone}
                        />
                    </Col>

                    {/* Colonne informations d'achat B2B */}
                    <Col xs={12} lg={6}>
                        <div
                            className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between"
                            style={{
                                backgroundColor: "var(--af-surface, #FFFFFF)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                                boxShadow: "0 2px 8px rgba(21, 55, 47, 0.04)",
                            }}
                        >
                            <div>
                                {/* Badges & Localisation */}
                                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                                    <div className="d-flex align-items-center gap-2">
                                        <Badge variant="green" size="md">
                                            {categoryName}
                                        </Badge>
                                        <span className="small text-muted fw-semibold">
                                            📍 {farmerZone}
                                        </span>
                                    </div>

                                    {isAvailable ? (
                                        <Badge variant="primary" size="md">
                                            ✓ Récolte disponible
                                        </Badge>
                                    ) : (
                                        <Badge variant="danger" size="md">
                                            Épuisé
                                        </Badge>
                                    )}
                                </div>

                                {/* Titre produit */}
                                <h1
                                    className="fw-bold mb-2"
                                    style={{
                                        color: "var(--af-green-950, #15372F)",
                                        fontSize: "clamp(1.75rem, 3vw, 2.3rem)",
                                        lineHeight: 1.2,
                                        letterSpacing: "-0.02em",
                                    }}
                                >
                                    {product.name}
                                </h1>

                                {/* Exploitant */}
                                <p className="mb-4 text-muted small">
                                    Produit par <strong className="text-dark">{farmerName}</strong> · Terroir de {farmerZone}
                                </p>

                                {/* Prix principal */}
                                <div
                                    className="p-3 rounded-3 mb-4 d-flex align-items-baseline gap-2"
                                    style={{ backgroundColor: "var(--af-canvas, #F6F8F5)" }}
                                >
                                    <span
                                        className="fw-bold"
                                        style={{
                                            fontSize: "2.1rem",
                                            color: "var(--af-green-900, #194638)",
                                            letterSpacing: "-0.03em",
                                        }}
                                    >
                                        {unitPrice ? `${unitPrice.toFixed(2)} MAD` : "Sur devis"}
                                    </span>
                                    {unitPrice && (
                                        <span className="text-muted fw-semibold" style={{ fontSize: "0.95rem" }}>
                                            net HT / {unitLabel}
                                        </span>
                                    )}
                                </div>

                                {/* Description succincte */}
                                <div className="mb-4">
                                    <h4 className="fw-bold mb-2" style={{ fontSize: "0.95rem", color: "var(--af-green-950, #15372F)" }}>
                                        Présentation du lot
                                    </h4>
                                    <p
                                        style={{
                                            color: "var(--af-ink-600, #68756E)",
                                            fontSize: "0.92rem",
                                            lineHeight: 1.65,
                                            margin: 0,
                                        }}
                                    >
                                        {product.description || "Production maraîchère de plein champ ou verger sous contrôle de maturité. Vente directe réservée aux professionnels."}
                                    </p>
                                </div>

                                {/* Choix de conditionnement si disponible */}
                                {quantities.length > 0 && (
                                    <div className="mb-4">
                                        <label className="form-label fw-bold small text-muted text-uppercase mb-2" style={{ letterSpacing: "0.05em" }}>
                                            Conditionnement professionnel disponible :
                                        </label>
                                        <div className="d-flex flex-wrap gap-2">
                                            {quantities.map((q) => {
                                                const isSelected = (selectedQty?.id === q.id);
                                                return (
                                                    <button
                                                        key={q.id}
                                                        type="button"
                                                        className="btn btn-sm rounded-pill px-3 py-2 fw-semibold transition-all"
                                                        style={{
                                                            backgroundColor: isSelected ? "var(--af-green-950, #15372F)" : "#FFFFFF",
                                                            color: isSelected ? "#FFFFFF" : "var(--af-green-950, #15372F)",
                                                            border: "1px solid",
                                                            borderColor: isSelected ? "var(--af-green-950, #15372F)" : "var(--af-border, #E2E9E3)",
                                                        }}
                                                        onClick={() => setSelectedQtyId(q.id)}
                                                    >
                                                        Pack {q.label} kg · {parseFloat(q.price).toFixed(2)} MAD
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Actions B2B */}
                            <div className="pt-3 border-top" style={{ borderColor: "var(--af-border, #E2E9E3)" }}>
                                <div className="d-flex flex-column flex-sm-row gap-3">
                                    <Button
                                        type="button"
                                        variant="primary"
                                        pill
                                        size="lg"
                                        className="flex-grow-1 text-center"
                                        onClick={() => setShowInquiryModal(true)}
                                    >
                                        📋 Transmettre une demande d'achat →
                                    </Button>

                                    {firstHarvest && selectedQty && (
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            pill
                                            size="lg"
                                            onClick={handleAddToCart}
                                            className="px-4"
                                            title="Ajouter au panier d'approvisionnement"
                                        >
                                            🛒 Ajouter
                                        </Button>
                                    )}
                                </div>

                                <div className="d-flex align-items-center gap-2 mt-3 small text-muted">
                                    <span>🔒</span>
                                    <span>Paiement direct à la livraison ou virement convenu avec l'agriculteur.</span>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* ── C. Spécifications & Profil exploitant ─────────────────── */}
                <Row className="g-4 mb-5">
                    <Col xs={12} lg={8}>
                        <ProductSpecsTable product={product} />
                    </Col>
                    <Col xs={12} lg={4}>
                        <div className="sticky-top" style={{ top: "108px" }}>
                            <ProductProducerCard
                                farmer={product.farmer}
                                onOpenInquiry={() => setShowInquiryModal(true)}
                            />
                        </div>
                    </Col>
                </Row>

                {/* ── D. Récoltes similaires ─────────────────────────────────── */}
                {relatedProducts.length > 0 && (
                    <section aria-label="Récoltes similaires" className="pt-4 border-top" style={{ borderColor: "var(--af-border, #E2E9E3)" }}>
                        <div className="d-flex justify-content-between align-items-baseline mb-4">
                            <div>
                                <span
                                    className="small text-uppercase fw-bold"
                                    style={{ color: "var(--af-green-700, #398565)", letterSpacing: "0.05em" }}
                                >
                                    RÉCOLTES DU MÊME TERROIR
                                </span>
                                <h3
                                    className="fw-bold mt-1 m-0"
                                    style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.35rem" }}
                                >
                                    Autres récoltes disponibles
                                </h3>
                            </div>

                            <Link
                                to="/products"
                                className="small fw-semibold text-decoration-none"
                                style={{ color: "var(--af-green-900, #194638)" }}
                            >
                                Tout voir →
                            </Link>
                        </div>

                        <Row className="g-4">
                            {relatedProducts.map((relProduct) => (
                                <Col key={relProduct.id} xs={12} sm={6} lg={3}>
                                    <ProductCard product={relProduct} />
                                </Col>
                            ))}
                        </Row>
                    </section>
                )}
            </Container>

            {/* Modal de demande d'achat directe (Lot 12) */}
            <ProductInquiryModal
                show={showInquiryModal}
                onHide={() => setShowInquiryModal(false)}
                product={product}
                farmer={product.farmer}
            />
        </div>
    );
}
