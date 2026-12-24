import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import heroImg from "../../assets/hero.png";
import { useTranslation } from "../../i18n/I18nContext";
import Logo from "../layout/Logo";
import "./HomeAbout.css";

const PRODUCE_IMG = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=85";

const PILLARS = [
    {
        num: "01",
        title: "Origine Directe Producteur",
        desc: "Exploitations réelles certifiées, sans intermédiaire dissimulé.",
    },
    {
        num: "02",
        title: "Tarification Libre & Juste",
        desc: "Prix fixés par l'agriculteur au pack ou au kilo.",
    },
    {
        num: "03",
        title: "Fraîcheur à Maturité",
        desc: "Récoltes cueillies à point et acheminées en circuit court.",
    },
    {
        num: "04",
        title: "Groupage par Zone",
        desc: "Tournées optimisées par bassin agricole pour réduire les coûts.",
    },
];

/**
 * HomeAbout — Editorial "À propos" inspiré du design moderne (Header + Bento Visual + Floating Stats + 4 Piliers)
 */
export default function HomeAbout() {
    const { t } = useTranslation();

    return (
        <section id="about" className="af-about">
            <Container>
                {/* 1. En-tête éditorial + CTA pill */}
                <div className="af-about-header">
                    <div className="af-about-header__copy">
                        <span className="af-about-eyebrow">({t("home.aboutEyebrow")})</span>
                        <h2 className="af-about-title">
                            {t("home.aboutTitle")}{" "}
                            <span className="af-about-title__accent">AgriFlow.</span>
                        </h2>
                        <p className="af-about-lead mb-0">
                            {t("home.aboutSubtitle")}
                        </p>
                    </div>

                    <div className="af-about-header__cta">
                        <Link to="/products" className="af-about-btn">
                            <span>Explorer le catalogue</span>
                            <span style={{ color: "var(--af-accent-light, #F2B84B)" }} aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>

                {/* 2. Galerie asymétrique + carte stats flottante (même hauteur) */}
                <Row className="g-4 align-items-stretch af-about-showcase">
                    <Col lg={4} className="af-about-side">
                        <div className="af-about-side__media">
                            <img
                                src={PRODUCE_IMG}
                                alt="Produits agricoles marocains frais en direct des terroirs"
                                loading="lazy"
                            />
                        </div>

                        <div className="af-about-brand">
                            <div className="af-about-brand__logo">
                                <Logo height={38} to={false} alt="Logo AgriFlow" />
                            </div>
                            <div className="af-about-brand__body">
                                <div className="af-about-brand__title">
                                    Agri<span>Flow</span> · {t("home.aboutBrandTitle")}
                                </div>
                                <p className="af-about-brand__desc mb-0">
                                    {t("home.aboutBrandDesc")}
                                </p>
                            </div>
                        </div>
                    </Col>

                    <Col lg={8} className="af-about-main">
                        <div className="af-about-hero-card">
                            <img
                                src={heroImg}
                                alt="Producteur partenaire AgriFlow et récoltes fraîches"
                                loading="lazy"
                            />

                            {/* Carte stats flottante en bas à droite */}
                            <div className="af-about-stats-float">
                                <div className="af-about-stat-item">
                                    <div className="af-about-stat-item__val">100%</div>
                                    <div className="af-about-stat-item__lbl">Producteurs vérifiés</div>
                                </div>
                                <div className="af-about-stat-divider" aria-hidden="true" />
                                <div className="af-about-stat-item">
                                    <div className="af-about-stat-item__val">0%</div>
                                    <div className="af-about-stat-item__lbl">Intermédiaire caché</div>
                                </div>
                                <div className="af-about-stat-divider d-none d-sm-block" aria-hidden="true" />
                                <div className="af-about-stat-item d-none d-sm-block">
                                    <div className="af-about-stat-item__val">24h</div>
                                    <div className="af-about-stat-item__lbl">Circuit court direct</div>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* 3. Bande des 4 piliers épurés en bas */}
                <Row className="g-3 g-md-4 af-about-pillars">
                    {PILLARS.map((pillar) => (
                        <Col key={pillar.num} xs={6} lg={3}>
                            <div className="af-about-pillar-item">
                                <div className="af-about-pillar-item__num">{pillar.num}</div>
                                <h4 className="af-about-pillar-item__title">{pillar.title}</h4>
                                <p className="af-about-pillar-item__desc mb-0">{pillar.desc}</p>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}
