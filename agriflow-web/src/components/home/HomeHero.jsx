import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/I18nContext";
import heroImg from "../../assets/hero.png";
import "./HomeHero.css";

/**
 * HomeHero — Section Hero éditoriale (AgriFlow B2B Marketplace)
 * Composition asymétrique 60/30/10 sur fond clair, contenu conservé à l'identique.
 */
export default function HomeHero() {
    const { t } = useTranslation();

    return (
        <section id="hero" className="af-hero" aria-labelledby="af-hero-title">
            <Container>
                <div className="af-hero__grid">
                    {/* Colonne éditoriale gauche */}
                    <div className="af-hero__content">
                        <div className="af-hero__eyebrow">
                            <span className="af-hero__eyebrow-dot" aria-hidden="true" />
                            <span>{t("home.heroBadge")}</span>
                        </div>

                        <h1 id="af-hero-title" className="af-hero__title">
                            {t("home.heroTitle")}
                        </h1>

                        <p className="af-hero__subtitle">
                            {t("home.heroSubtitle")}
                        </p>

                        <div className="af-hero__actions">
                            <Link to="/products" className="af-hero__cta af-hero__cta--primary">
                                <span>{t("home.heroExplore")}</span>
                                <span className="af-hero__cta-arrow" aria-hidden="true">→</span>
                            </Link>

                            <Link to="/register/farmer" className="af-hero__cta af-hero__cta--secondary">
                                {t("home.heroSell")}
                            </Link>
                        </div>

                        <div className="af-hero__assurance">
                            <span className="af-hero__assurance-label">Garantie AgriFlow</span>
                            <span className="af-hero__assurance-sep" aria-hidden="true" />
                            <span className="af-hero__assurance-text">
                                Exploitants vérifiés individuellement. Prix directs fixés par les producteurs.
                            </span>
                        </div>
                    </div>

                    {/* Colonne visuelle droite */}
                    <div className="af-hero__media">
                        <div className="af-hero__backdrop" aria-hidden="true" />
                        <div className="af-hero__frame">
                            <img
                                src={heroImg}
                                alt="Exploitation agricole marocaine et récoltes en direct"
                                loading="eager"
                                className="af-hero__img"
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
