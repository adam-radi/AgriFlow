import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchProducts } from "../../features/products/productSlice";
import {
    selectAllProducts,
    selectProductsLoading,
    selectProductsError,
} from "../../features/products/productSelectors";
import { useTranslation } from "../../i18n/I18nContext";
import {
    Button,
    LoadingState,
    EmptyState,
    ErrorState,
} from "../common";
import "./HomeFeaturedProducts.css";

const FALLBACK_IMG =
    "https://images.unsplash.com/photo-1582515073490-39981397c445?w=700&q=80";

function getProductPrice(product) {
    const quantities = product.quantities ?? [];
    if (quantities.length > 0 && quantities[0].price != null) {
        return {
            price: parseFloat(quantities[0].price).toFixed(2),
            unit: quantities[0].label ?? "lot",
        };
    }
    if (product.price != null) {
        return { price: parseFloat(product.price).toFixed(2), unit: "kg" };
    }
    if (product.base_price != null) {
        return { price: parseFloat(product.base_price).toFixed(2), unit: "kg" };
    }
    return { price: null, unit: "unité" };
}

/**
 * HomeFeaturedProducts — Catalogue B2B AgriFlow (3 cartes centrées + pill prix + CTA centré)
 */
export default function HomeFeaturedProducts() {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const products = useSelector(selectAllProducts);
    const loading = useSelector(selectProductsLoading);
    const error = useSelector(selectProductsError);
    const hasFetchedRef = useRef(false);

    useEffect(() => {
        if (!hasFetchedRef.current) {
            hasFetchedRef.current = true;
            dispatch(fetchProducts());
        }
    }, [dispatch]);

    const displayProducts = Array.isArray(products) ? products.slice(0, 4) : [];

    return (
        <section id="products" className="af-fp-section">
            <Container>
                {/* Centered Header */}
                <div className="af-fp-header">
                    <h2 className="af-fp-title">{t("home.featuredTitle")}</h2>
                    <p className="af-fp-subtitle mb-0">{t("home.featuredSubtitle")}</p>
                </div>

                {/* Error state */}
                {error && !loading && (
                    <div className="mb-4">
                        <ErrorState
                            title="Information catalogue"
                            message="Impossible de synchroniser le catalogue en direct pour le moment."
                            onRetry={() => dispatch(fetchProducts())}
                            retryLabel="Réessayer"
                        />
                    </div>
                )}

                {/* Loading state */}
                {loading && !error && products.length === 0 && (
                    <LoadingState variant="card" count={3} height={320} />
                )}

                {/* Empty state */}
                {!loading && !error && displayProducts.length === 0 && (
                    <EmptyState
                        title="Aucune récolte actuellement listée"
                        description="Les agriculteurs partenaires publient leurs disponibilités au fur et à mesure des récoltes et saisons."
                        action={
                            <Button
                                as={Link}
                                to="/register/farmer"
                                variant="primary"
                                pill
                            >
                                Proposer une récolte en tant que producteur
                            </Button>
                        }
                    />
                )}

                {/* 3-Column Showcase Grid */}
                {displayProducts.length > 0 && (
                    <>
                        <Row className="g-4 af-fp-row">
                            {displayProducts.map((product) => {
                                const { price, unit } = getProductPrice(product);
                                const imgSrc =
                                    product.image_url ||
                                    product.image ||
                                    FALLBACK_IMG;
                                const zone = product.farmer?.zone || "Maroc";
                                const category =
                                    (typeof product.category === "object"
                                        ? product.category?.name
                                        : product.category) ||
                                    product.variety ||
                                    "Récolte directe";

                                return (
                                    <Col key={product.id} xs={12} md={6} lg={3} className="af-fp-col">
                                        <article className="af-fp-card">
                                            <Link to={`/products/${product.id}`} className="af-fp-card__media">
                                                <img
                                                    src={imgSrc}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.currentTarget.src = FALLBACK_IMG;
                                                    }}
                                                />
                                            </Link>

                                            <div className="af-fp-card__body">
                                                <h3 className="af-fp-card__title">
                                                    {product.name}
                                                </h3>
                                                <p className="af-fp-card__desc">
                                                    {product.description || "Lot agricole frais issu directement d'exploitations partenaires vérifiées."}
                                                </p>

                                                {/* Dark pill price badge */}
                                                {price && (
                                                    <div className="af-fp-card__price-pill">
                                                        <span className="af-fp-card__price">{price} MAD</span>
                                                        <span className="af-fp-card__unit">/{unit}</span>
                                                    </div>
                                                )}

                                                {/* 2 subtle metadata pills */}
                                                <div className="af-fp-card__tags">
                                                    <span className="af-fp-card__tag">{category}</span>
                                                    <span className="af-fp-card__tag">{zone}</span>
                                                </div>

                                                {/* Full-width light pill button */}
                                                <Link
                                                    to={`/products/${product.id}`}
                                                    className="af-fp-card__btn"
                                                >
                                                    Voir le lot
                                                </Link>
                                            </div>
                                        </article>
                                    </Col>
                                );
                            })}
                        </Row>

                        {/* Centered Dark CTA Button */}
                        <div className="af-fp-footer-cta">
                            <Link to="/products" className="af-fp-all-btn">
                                {t("home.featuredViewAll")} ({products.length})
                            </Link>
                        </div>
                    </>
                )}
            </Container>
        </section>
    );
}
