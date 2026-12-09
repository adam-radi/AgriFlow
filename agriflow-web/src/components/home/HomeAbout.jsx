import { Container, Row, Col } from "react-bootstrap";
import heroImg from "../../assets/hero.png";
import { Card } from "../common";
import { useTranslation } from "../../i18n/I18nContext";
import Logo from "../layout/Logo";
import "./HomeAbout.css";

/**
 * HomeAbout — Présentation de la mission et des engagements AgriFlow (Lot 13)
 * Design épuré Samsung One UI : typographie soignée, grille 4 piliers, photos réelles.
 */
export default function HomeAbout() {
    const { t } = useTranslation();
    return (
        <section
            id="about"
            className="af-about"
            style={{
                backgroundColor: "#FFFFFF",
                padding: "96px 0",
                borderTop: "1px solid var(--af-border, #E2E9E3)",
                borderBottom: "1px solid var(--af-border, #E2E9E3)",
            }}
        >
            <Container>
                <Row className="g-5 align-items-center">
                    {/* Colonne gauche : Titre, manifeste et vignettes visuelles */}
                    <Col lg={5} className="af-about-col-left">
                        <div
                            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
                            style={{
                                backgroundColor: "var(--af-green-100, #E8F2EC)",
                                color: "var(--af-green-900, #194638)",
                                fontSize: "0.78rem",
                                fontWeight: 700,
                                letterSpacing: "0.06em",
                            }}
                        >
                            {t("home.aboutEyebrow")}
                        </div>

                        <h2
                            className="fw-bold mb-3 af-about-title"
                            style={{
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "clamp(2rem, 3.6vw, 2.7rem)",
                                lineHeight: 1.18,
                                letterSpacing: "-0.03em",
                            }}
                        >
                            {t("home.aboutTitle")}
                        </h2>

                        <p
                            className="mb-4 af-about-lead"
                            style={{
                                color: "var(--af-ink-600, #68756E)",
                                fontSize: "1.05rem",
                                lineHeight: 1.7,
                            }}
                        >
                            {t("home.aboutSubtitle")}
                        </p>

                        {/* Identité de marque AgriFlow avec Logo officiel */}
                        <div
                            className="p-3 p-sm-4 rounded-4 mb-4 d-flex align-items-center gap-3 af-about-brand"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                            }}
                        >
                            <div
                                className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-3 p-2"
                                style={{
                                    backgroundColor: "#FFFFFF",
                                    border: "1px solid var(--af-border, #E2E9E3)",
                                }}
                            >
                                <Logo height={52} to={false} alt="Identité visuelle AgriFlow" />
                            </div>
                            <div>
                                <div
                                    className="fw-bold mb-1"
                                    style={{ color: "var(--af-green-950, #15372F)", fontSize: "1rem" }}
                                >
                                    Agri<span style={{ color: "var(--af-green-600, #398565)" }}>Flow</span> · {t("home.aboutBrandTitle")}
                                </div>
                                <p
                                    className="mb-0 small"
                                    style={{ color: "var(--af-ink-600, #68756E)", lineHeight: 1.55 }}
                                >
                                    {t("home.aboutBrandDesc")}
                                </p>
                            </div>
                        </div>

                        {/* 2 vignettes photos réelles */}
                        <div className="d-flex gap-3 pt-2 af-about-vignettes">
                            <div
                                style={{
                                    width: "140px",
                                    height: "105px",
                                    borderRadius: "18px",
                                    overflow: "hidden",
                                    position: "relative",
                                    boxShadow: "0 6px 16px rgba(21, 55, 47, 0.08)",
                                    border: "1px solid var(--af-border, #E2E9E3)",
                                }}
                            >
                                <img
                                    src={heroImg}
                                    alt="Terroir maraîcher marocain"
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                                <div
                                    style={{
                                        position: "absolute",
                                        bottom: 0,
                                        insetInline: 0,
                                        padding: "4px 8px",
                                        backgroundColor: "rgba(21, 55, 47, 0.8)",
                                        color: "#FFFFFF",
                                        fontSize: "0.72rem",
                                        fontWeight: 600,
                                        textAlign: "center",
                                    }}
                                >
                                    Plein champ
                                </div>
                            </div>

                            <div
                                style={{
                                    width: "140px",
                                    height: "105px",
                                    borderRadius: "18px",
                                    overflow: "hidden",
                                    position: "relative",
                                    boxShadow: "0 6px 16px rgba(21, 55, 47, 0.08)",
                                    border: "1px solid var(--af-border, #E2E9E3)",
                                }}
                            >
                                <img
                                    src={heroImg}
                                    alt="Récoltes d'agrumes et primeurs"
                                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "bottom" }}
                                />
                                <div
                                    style={{
                                        position: "absolute",
                                        bottom: 0,
                                        insetInline: 0,
                                        padding: "4px 8px",
                                        backgroundColor: "rgba(21, 55, 47, 0.8)",
                                        color: "#FFFFFF",
                                        fontSize: "0.72rem",
                                        fontWeight: 600,
                                        textAlign: "center",
                                    }}
                                >
                                    Vergers &amp; Serres
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* Colonne droite : 4 piliers d'engagement */}
                    <Col lg={7} className="af-about-col-right">
                        <Row className="g-3 af-about-pillars">
                            <Col sm={6} className="af-about-pillar">
                                <Card variant="muted" className="p-4 h-100">
                                    <div
                                        className="fw-bold mb-1"
                                        style={{ color: "var(--af-green-600, #398565)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.06em" }}
                                    >
                                        01 · Transparence
                                    </div>
                                    <h4 className="fw-bold mb-2" style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.1rem" }}>
                                        Origine Directe Producteur
                                    </h4>
                                    <p className="small mb-0" style={{ color: "var(--af-ink-600, #68756E)", lineHeight: 1.6 }}>
                                        Chaque lot est rattaché à une exploitation réelle certifiée par notre équipe. Pas d'intermédiaire dissimulé.
                                    </p>
                                </Card>
                            </Col>

                            <Col sm={6} className="af-about-pillar">
                                <Card variant="muted" className="p-4 h-100">
                                    <div
                                        className="fw-bold mb-1"
                                        style={{ color: "var(--af-green-600, #398565)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.06em" }}
                                    >
                                        02 · Équité
                                    </div>
                                    <h4 className="fw-bold mb-2" style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.1rem" }}>
                                        Tarification Libre &amp; Juste
                                    </h4>
                                    <p className="small mb-0" style={{ color: "var(--af-ink-600, #68756E)", lineHeight: 1.6 }}>
                                        Les agriculteurs fixent eux-mêmes leurs prix au pack ou au kilo. La marge commerciale reste entre les acteurs réels.
                                    </p>
                                </Card>
                            </Col>

                            <Col sm={6} className="af-about-pillar">
                                <Card variant="muted" className="p-4 h-100">
                                    <div
                                        className="fw-bold mb-1"
                                        style={{ color: "var(--af-green-600, #398565)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.06em" }}
                                    >
                                        03 · Qualité
                                    </div>
                                    <h4 className="fw-bold mb-2" style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.1rem" }}>
                                        Fraîcheur à Maturité
                                    </h4>
                                    <p className="small mb-0" style={{ color: "var(--af-ink-600, #68756E)", lineHeight: 1.6 }}>
                                        Les récoltes sont cueillies au bon moment et acheminées sans passage prolongé par des hangars de stockage spéculatifs.
                                    </p>
                                </Card>
                            </Col>

                            <Col sm={6} className="af-about-pillar">
                                <Card variant="muted" className="p-4 h-100">
                                    <div
                                        className="fw-bold mb-1"
                                        style={{ color: "var(--af-green-600, #398565)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.06em" }}
                                    >
                                        04 · Logistique
                                    </div>
                                    <h4 className="fw-bold mb-2" style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.1rem" }}>
                                        Groupage par Zone
                                    </h4>
                                    <p className="small mb-0" style={{ color: "var(--af-ink-600, #68756E)", lineHeight: 1.6 }}>
                                        Organisation intelligente des tournées par zone géographique pour réduire les coûts d'acheminement et les délais.
                                    </p>
                                </Card>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
