import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { useTranslation } from "../../i18n/I18nContext";
import logoImg from "../../assets/logo.png";
import "./HomeBrandIdentity.css";

const FARMER_FIELD_IMG =
    "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=700&q=80";
const CHEF_KITCHEN_IMG =
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=700&q=80";
const PRODUCE_CRATE_IMG =
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&q=80";
const BUYER_WAREHOUSE_IMG =
    "https://images.unsplash.com/photo-1553413077-190dd305871c?w=700&q=80";
const TERROIR_BG_IMG =
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80";

/**
 * HomeBrandIdentity — Section 2 : Passerelle directe Terroirs <-> Professionnels
 */
export default function HomeBrandIdentity() {
    const { t } = useTranslation();

    const rawTitle = t("home.brandTitle");
    const highlightPhrase = "les professionnels.";
    const hasFrHighlight = rawTitle.includes(highlightPhrase);

    return (
        <section id="brand-identity" className="af-bi">
            {/* Atmospheric landscape backdrop */}
            <div
                className="af-bi-backdrop"
                style={{ backgroundImage: `url(${TERROIR_BG_IMG})` }}
                aria-hidden="true"
            />
            <div className="af-bi-backdrop-overlay" aria-hidden="true" />

            <Container className="af-bi-container">
                {/* ── 1. En-tête éditorial ──────────────────────────────────── */}
                <div className="af-bi-header">
                    <h2 className="af-bi-title">
                        {hasFrHighlight ? (
                            <>
                                {rawTitle.replace(highlightPhrase, "")}
                                <span className="af-bi-title__highlight">
                                    {highlightPhrase}
                                </span>
                            </>
                        ) : (
                            rawTitle
                        )}
                    </h2>
                    <p className="af-bi-subtitle mb-0">{t("home.brandSubtitle")}</p>
                </div>

                {/* ── 2. Circuit Graphique : 01 Agriculteur -> AgriFlow Direct -> 02 Client Pro ── */}
                <div className="af-bi-circuit" aria-label="Circuit direct AgriFlow">
                    {/* Nœud 1 : Agriculteur */}
                    <div className="af-bi-node af-bi-node--photo">
                        <div className="af-bi-node__num-badge">01</div>
                        <div className="af-bi-node__body">
                            <h3 className="af-bi-node__title">Agriculteur &amp; Coopérative</h3>
                            <p className="af-bi-node__desc mb-0">
                                Récolte fraîche, prix fixé librement par le producteur.
                            </p>
                        </div>
                        <div className="af-bi-node__media">
                            <img
                                src={FARMER_FIELD_IMG}
                                alt="Agriculteur dans ses cultures"
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Connecteur 1 */}
                    <div className="af-bi-connector" aria-hidden="true">
                        <svg className="af-bi-connector__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                        <span className="af-bi-connector__pill">0% intermédiaire</span>
                        <svg className="af-bi-connector__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </div>

                    {/* Nœud 2 : AgriFlow Hub */}
                    <div className="af-bi-node af-bi-node--hub">
                        <div className="af-bi-hub-ring">
                            <img src={logoImg} alt="AgriFlow" className="af-bi-hub-logo" />
                        </div>
                        <div className="af-bi-node__step af-bi-node__step--light">
                            <span aria-hidden="true">✦</span> Plateforme B2B
                        </div>
                        <h3 className="af-bi-node__title af-bi-node__title--light">
                            AgriFlow Direct
                        </h3>
                        <p className="af-bi-node__desc af-bi-node__desc--light mb-0">
                            Mise en relation vérifiée, commandes &amp; groupage par zone.
                        </p>
                    </div>

                    {/* Connecteur 2 */}
                    <div className="af-bi-connector" aria-hidden="true">
                        <svg className="af-bi-connector__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                        <span className="af-bi-connector__pill">Circuit court</span>
                        <svg className="af-bi-connector__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </div>

                    {/* Nœud 3 : Client Pro */}
                    <div className="af-bi-node af-bi-node--photo">
                        <div className="af-bi-node__num-badge">02</div>
                        <div className="af-bi-node__body">
                            <h3 className="af-bi-node__title">Client Professionnel</h3>
                            <p className="af-bi-node__desc mb-0">
                                Restaurants, hôtels &amp; grossistes livrés à maturité optimale.
                            </p>
                        </div>
                        <div className="af-bi-node__media">
                            <img
                                src={CHEF_KITCHEN_IMG}
                                alt="Chef en cuisine avec des produits frais"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>

                {/* ── 3. Deux cartes d'action Producteur / Acheteur ─────────── */}
                <Row className="g-4 align-items-stretch">
                    {/* Carte Producteurs */}
                    <Col lg={6}>
                        <div className="af-bi-card af-bi-card--light">
                            <div className="af-bi-card__content">
                                <span className="af-bi-card__pill-badge af-bi-card__pill-badge--light">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                                    </svg>
                                    <span>Pour les Producteurs</span>
                                </span>

                                <h3 className="af-bi-card__title">
                                    Vendez vos récoltes au juste prix, sans intermédiaire.
                                </h3>
                                <p className="af-bi-card__desc">
                                    Publiez vos volumes disponibles, fixez librement vos tarifs au kilo ou au lot, et recevez directement les commandes des professionnels.
                                </p>

                                <div className="af-bi-inline-features">
                                    <span>Fixation libre des prix</span>
                                    <span className="af-bi-inline-divider" aria-hidden="true" />
                                    <span>Zéro commission cachée</span>
                                    <span className="af-bi-inline-divider" aria-hidden="true" />
                                    <span>Accès direct B2B</span>
                                </div>

                                <div className="af-bi-card__actions">
                                    <Link to="/register/farmer" className="af-bi-cta af-bi-cta--dark">
                                        <span>Devenir producteur partenaire</span>
                                        <span aria-hidden="true">→</span>
                                    </Link>
                                </div>
                            </div>

                            <div className="af-bi-card__visual af-bi-card__visual--light" aria-hidden="true">
                                <div className="af-bi-card__shape" />
                                <img
                                    src={PRODUCE_CRATE_IMG}
                                    alt=""
                                    className="af-bi-card__photo-crate"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </Col>

                    {/* Carte Acheteurs Pro */}
                    <Col lg={6}>
                        <div className="af-bi-card af-bi-card--dark">
                            <div className="af-bi-card__content">
                                <span className="af-bi-card__pill-badge af-bi-card__pill-badge--dark">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <circle cx="9" cy="21" r="1" />
                                        <circle cx="20" cy="21" r="1" />
                                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                    </svg>
                                    <span>Pour les Acheteurs Pro</span>
                                </span>

                                <h3 className="af-bi-card__title af-bi-card__title--light">
                                    Approvisionnez-vous à la source en toute transparence.
                                </h3>
                                <p className="af-bi-card__desc af-bi-card__desc--light">
                                    Consultez les disponibilités réelles par région, comparez les lots vérifiés et suivez vos livraisons en temps réel.
                                </p>

                                <div className="af-bi-tags af-bi-tags--dark">
                                    <span>
                                        <i className="af-bi-check" aria-hidden="true">✓</i>
                                        Producteurs vérifiés
                                    </span>
                                    <span>
                                        <i className="af-bi-check" aria-hidden="true">✓</i>
                                        Traçabilité par lot
                                    </span>
                                    <span>
                                        <i className="af-bi-check" aria-hidden="true">✓</i>
                                        Livraison groupée
                                    </span>
                                </div>

                                <div className="af-bi-card__actions">
                                    <Link to="/register/client" className="af-bi-cta af-bi-cta--light">
                                        <span>Ouvrir un compte acheteur</span>
                                        <span style={{ color: "var(--af-accent, #D99B26)" }} aria-hidden="true">→</span>
                                    </Link>
                                </div>
                            </div>

                            <div className="af-bi-card__visual af-bi-card__visual--dark" aria-hidden="true">
                                <img
                                    src={BUYER_WAREHOUSE_IMG}
                                    alt=""
                                    className="af-bi-card__photo-buyer"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
