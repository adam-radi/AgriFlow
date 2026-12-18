import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { useTranslation } from "../../i18n/I18nContext";
import logoImg from "../../assets/logo.png";
import "./HomeBrandIdentity.css";

/**
 * HomeBrandIdentity — Section 2 : Circuit Direct Visuel (Producteur -> AgriFlow -> Client Pro)
 */
export default function HomeBrandIdentity() {
    const { t } = useTranslation();

    return (
        <section id="brand-identity" className="af-bi">
            <Container>
                {/* ── 1. En-tête éditorial ──────────────────────────────────── */}
                <div className="af-bi-header">
                    <span className="af-bi-eyebrow">{t("home.brandEyebrow")}</span>
                    <h2 className="af-bi-title">{t("home.brandTitle")}</h2>
                    <p className="af-bi-subtitle mb-0">{t("home.brandSubtitle")}</p>
                </div>

                {/* ── 2. Circuit Graphique : Agriculteur -> AgriFlow -> Client ── */}
                <div className="af-bi-circuit" aria-label="Circuit direct AgriFlow">
                    {/* Nœud 1 : Agriculteur */}
                    <div className="af-bi-node af-bi-node--farmer">
                        <div className="af-bi-node__icon" aria-hidden="true">
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                            </svg>
                        </div>
                        <div className="af-bi-node__step">01 · Terroir</div>
                        <h3 className="af-bi-node__title">Agriculteur &amp; Coopérative</h3>
                        <p className="af-bi-node__desc mb-0">
                            Récolte fraîche, prix fixé librement par le producteur.
                        </p>
                    </div>

                    {/* Connecteur 1 */}
                    <div className="af-bi-connector" aria-hidden="true">
                        <div className="af-bi-connector__line" />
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
                        <div className="af-bi-node__step af-bi-node__step--light">Plateforme B2B</div>
                        <h3 className="af-bi-node__title af-bi-node__title--light">
                            Agri<span>Flow</span> Direct
                        </h3>
                        <p className="af-bi-node__desc af-bi-node__desc--light mb-0">
                            Mise en relation vérifiée, commandes &amp; groupage par zone.
                        </p>
                    </div>

                    {/* Connecteur 2 */}
                    <div className="af-bi-connector" aria-hidden="true">
                        <div className="af-bi-connector__line" />
                        <span className="af-bi-connector__pill">Circuit court</span>
                        <svg className="af-bi-connector__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </div>

                    {/* Nœud 3 : Client Pro */}
                    <div className="af-bi-node af-bi-node--client">
                        <div className="af-bi-node__icon" aria-hidden="true">
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                                <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                                <path d="M2 7h20" />
                                <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
                            </svg>
                        </div>
                        <div className="af-bi-node__step">02 · Réception</div>
                        <h3 className="af-bi-node__title">Client Professionnel</h3>
                        <p className="af-bi-node__desc mb-0">
                            Restaurants, hôtels &amp; grossistes livrés à maturité optimale.
                        </p>
                    </div>
                </div>

                {/* ── 3. Deux cartes d'action Producteur / Acheteur ─────────── */}
                <Row className="g-4 align-items-stretch">
                    <Col lg={6}>
                        <div className="af-bi-card af-bi-card--light">
                            <div>
                                <div className="af-bi-card__top">
                                    <span className="af-bi-card__kicker">Pour les Producteurs</span>
                                    <span className="af-bi-card__badge">Exploitants &amp; Coopératives</span>
                                </div>
                                <h3 className="af-bi-card__title">
                                    Vendez vos récoltes au juste prix, sans intermédiaire.
                                </h3>
                                <p className="af-bi-card__desc">
                                    Publiez vos volumes disponibles, fixez librement vos tarifs au kilo ou au lot, et recevez directement les commandes des professionnels.
                                </p>
                                <div className="af-bi-tags">
                                    <span>Fixation libre des prix</span>
                                    <span>Zéro commission cachée</span>
                                    <span>Accès direct B2B</span>
                                </div>
                            </div>
                            <div className="af-bi-card__footer">
                                <Link to="/register/farmer" className="af-bi-cta af-bi-cta--dark">
                                    <span>Devenir producteur partenaire</span>
                                    <span style={{ color: "var(--af-accent-light, #F2B84B)" }} aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>
                    </Col>

                    <Col lg={6}>
                        <div className="af-bi-card af-bi-card--dark">
                            <div>
                                <div className="af-bi-card__top">
                                    <span className="af-bi-card__kicker af-bi-card__kicker--light">Pour les Acheteurs Pro</span>
                                    <span className="af-bi-card__badge af-bi-card__badge--light">Hôtels · Restaurants · Grossistes</span>
                                </div>
                                <h3 className="af-bi-card__title af-bi-card__title--light">
                                    Approvisionnez-vous à la source en toute transparence.
                                </h3>
                                <p className="af-bi-card__desc af-bi-card__desc--light">
                                    Consultez les disponibilités réelles par région, comparez les lots vérifiés et suivez vos livraisons en temps réel.
                                </p>
                                <div className="af-bi-tags af-bi-tags--dark">
                                    <span>Producteurs vérifiés</span>
                                    <span>Traçabilité par lot</span>
                                    <span>Livraison groupée</span>
                                </div>
                            </div>
                            <div className="af-bi-card__footer af-bi-card__footer--dark">
                                <Link to="/register/client" className="af-bi-cta af-bi-cta--light">
                                    <span>Ouvrir un compte acheteur</span>
                                    <span style={{ color: "var(--af-accent, #D99B26)" }} aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
