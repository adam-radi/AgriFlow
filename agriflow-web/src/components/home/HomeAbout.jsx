import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/I18nContext";
import Logo from "../layout/Logo";
import "./HomeAbout.css";

const PRODUCE_IMG =
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&q=85";

/**
 * HomeAbout — Section 04 : Notre Mission
 * Mise en page éditoriale épurée : manifeste en tête + diptyque photo / signature.
 */
export default function HomeAbout() {
    const { t } = useTranslation();

    return (
        <section id="about" className="af-about" aria-labelledby="af-about-title">
            <Container>
                {/* ── 1. Manifeste éditorial ─────────────────────────────── */}
                <div className="af-about__top">
                    <div className="af-about__heading">
                        <div className="af-about__eyebrow">
                            <span className="af-about__eyebrow-bar" aria-hidden="true" />
                            <span>{t("home.aboutEyebrow")}</span>
                        </div>
                        <h2 id="af-about-title" className="af-about__title">
                            {t("home.aboutTitle")}
                        </h2>
                    </div>

                    <div className="af-about__intro">
                        <p className="af-about__lead">{t("home.aboutSubtitle")}</p>
                        <Link to="/products" className="af-about__cta">
                            <span>Explorer le catalogue</span>
                            <span className="af-about__cta-arrow" aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>

                {/* ── 2. Diptyque visuel asymétrique ─────────────────────── */}
                <div className="af-about__diptych">
                    <div className="af-about__media">
                        <img
                            src={PRODUCE_IMG}
                            alt="Produits agricoles marocains frais en direct des terroirs"
                            loading="lazy"
                            className="af-about__img"
                        />
                    </div>

                    <aside className="af-about__signature">
                        <div className="af-about__sig-logo">
                            <Logo height={34} to={false} alt="Logo AgriFlow" />
                        </div>

                        <div className="af-about__sig-body">
                            <span className="af-about__sig-kicker">
                                {t("home.aboutBrandTitle")}
                            </span>
                            <h3 className="af-about__sig-title">
                                Agri<span>Flow</span>
                            </h3>
                            <p className="af-about__sig-desc">
                                {t("home.aboutBrandDesc")}
                            </p>
                        </div>
                    </aside>
                </div>
            </Container>
        </section>
    );
}
