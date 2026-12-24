import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import { useTranslation } from "../../i18n/I18nContext";
import logoImg from "../../assets/logo.png";
import "./HomeBrandIdentity.css";

/**
 * HomeBrandIdentity — Section 02 : Le circuit direct
 * Agriculteur -> AgriFlow -> Acheteur professionnel
 * Composition unifiée, compacte (< 100vh), règle 60 / 30 / 10.
 */
export default function HomeBrandIdentity() {
    const { t } = useTranslation();

    return (
        <section id="brand-identity" className="af-bi" aria-labelledby="af-bi-title">
            <Container>
                {/* ── En-tête éditorial compact ───────────────────────────── */}
                <div className="af-bi__header">
                    <span className="af-bi__eyebrow">{t("home.brandEyebrow")}</span>
                    <h2 id="af-bi-title" className="af-bi__title">
                        {t("home.brandTitle")}
                    </h2>
                    <p className="af-bi__subtitle">{t("home.brandSubtitle")}</p>
                </div>

                {/* ── Circuit unifié : Producteur -> AgriFlow -> Acheteur Pro ─ */}
                <div className="af-bi__stage" aria-label="Circuit direct AgriFlow">
                    {/* Acteur 1 : Agriculteur / Producteur */}
                    <article className="af-bi__actor af-bi__actor--farmer">
                        <div className="af-bi__actor-head">
                            <div className="af-bi__actor-icon af-bi__actor-icon--farmer" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                                </svg>
                            </div>
                            <div>
                                <span className="af-bi__step">01 · Terroir</span>
                                <h3 className="af-bi__actor-title">Agriculteur &amp; Coopérative</h3>
                            </div>
                        </div>

                        <p className="af-bi__actor-desc">
                            Récolte fraîche, volumes disponibles et tarifs fixés librement par le producteur.
                        </p>

                        <Link to="/register/farmer" className="af-bi__actor-cta af-bi__actor-cta--farmer">
                            <span>Devenir producteur partenaire</span>
                            <span className="af-bi__cta-arrow" aria-hidden="true">→</span>
                        </Link>
                    </article>

                    {/* Connecteur 1 */}
                    <div className="af-bi__link" aria-hidden="true">
                        <span className="af-bi__link-line" />
                        <span className="af-bi__link-tag">0% intermédiaire</span>
                        <span className="af-bi__link-chevron">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </span>
                    </div>

                    {/* Pivot central : AgriFlow */}
                    <div className="af-bi__hub">
                        <div className="af-bi__hub-emblem">
                            <img src={logoImg} alt="AgriFlow" className="af-bi__hub-logo" />
                        </div>
                        <span className="af-bi__hub-kicker">Plateforme B2B</span>
                        <h3 className="af-bi__hub-title">
                            Agri<span>Flow</span> Direct
                        </h3>
                        <p className="af-bi__hub-desc">
                            Mise en relation vérifiée et groupage par zone.
                        </p>
                    </div>

                    {/* Connecteur 2 */}
                    <div className="af-bi__link" aria-hidden="true">
                        <span className="af-bi__link-line" />
                        <span className="af-bi__link-tag">Circuit court</span>
                        <span className="af-bi__link-chevron">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </span>
                    </div>

                    {/* Acteur 2 : Acheteur Professionnel */}
                    <article className="af-bi__actor af-bi__actor--buyer">
                        <div className="af-bi__actor-head">
                            <div className="af-bi__actor-icon af-bi__actor-icon--buyer" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                                    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                                    <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                                    <path d="M2 7h20" />
                                </svg>
                            </div>
                            <div>
                                <span className="af-bi__step">02 · Réception</span>
                                <h3 className="af-bi__actor-title">Client Professionnel</h3>
                            </div>
                        </div>

                        <p className="af-bi__actor-desc">
                            Restaurants, hôtels et grossistes approvisionnés à la source en toute transparence.
                        </p>

                        <Link to="/register/client" className="af-bi__actor-cta af-bi__actor-cta--buyer">
                            <span>Ouvrir un compte acheteur</span>
                            <span className="af-bi__cta-arrow" aria-hidden="true">→</span>
                        </Link>
                    </article>
                </div>
            </Container>
        </section>
    );
}
