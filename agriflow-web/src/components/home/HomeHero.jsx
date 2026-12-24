import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/I18nContext";
import heroImg from "../../assets/hero.png";
import "./HomeHero.css";

/**
 * HomeHero — Hero Section plein écran pour la Marketplace B2B AgriFlow (Lot 13)
 * Design éditorial moderne, contrastes étudiés, typographie Samsung One UI.
 * Classes af-hero-* : sans effet sur Desktop, elles servent uniquement aux
 * media queries Mobile & Tablet de HomeHero.css.
 */
export default function HomeHero() {
    const { t } = useTranslation();
    return (
        <section
            id="hero"
            className="af-hero"
            style={{
                backgroundColor: "var(--af-canvas, #F6F8F5)",
                padding: "8px 0 24px",
                maxHeight: "100vh",
                overflow: "hidden",
            }}
        >
            <Container>
                {/* Conteneur Hero Widescreen contraint dans le viewport */}
                <div
                    className="af-hero-frame"
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "calc(100vh - 120px)",
                        maxHeight: "calc(100vh - 120px)",
                        minHeight: "520px",
                        borderRadius: "clamp(20px, 2.5vw, 32px)",
                        overflow: "hidden",
                        border: "1px solid rgba(226, 233, 227, 0.9)",
                        boxShadow: "0 20px 50px rgba(21, 55, 47, 0.14)",
                        backgroundColor: "#15372F",
                    }}
                >
                    {/* Liseré supérieur discret (lmsa khfifa 60/30/10) */}
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            height: "3px",
                            zIndex: 3,
                            background:
                                "linear-gradient(90deg, #15372F 0%, var(--af-accent-light, #F2B84B) 50%, #398565 100%)",
                        }}
                    />

                    {/* Photographie agricole de fond */}
                    <img
                        src={heroImg}
                        alt="Exploitation agricole marocaine et récoltes en direct"
                        loading="eager"
                        style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: "center 38%",
                            display: "block",
                        }}
                    />

                    {/* Gradient Overlay pour lisibilité et contraste élevé */}
                    <div
                        className="af-hero-overlay"
                        style={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "linear-gradient(180deg, rgba(21, 55, 47, 0.25) 0%, rgba(21, 55, 47, 0.65) 50%, rgba(21, 55, 47, 0.92) 100%)",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            padding: "clamp(24px, 4vw, 48px)",
                        }}
                    >
                        {/* Tags supérieurs */}
                        <div className="d-flex justify-content-between align-items-center">
                            <span
                                className="px-3 py-1 rounded-pill fw-bold af-hero-badge"
                                style={{
                                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                                    backdropFilter: "blur(12px)",
                                    WebkitBackdropFilter: "blur(12px)",
                                    color: "#FFFFFF",
                                    fontSize: "0.78rem",
                                    letterSpacing: "0.08em",
                                    border: "1px solid rgba(242, 184, 75, 0.35)",
                                }}
                            >
                                <span style={{ display: "inline-block", width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "var(--af-accent-light, #F2B84B)", marginRight: "8px", verticalAlign: "middle" }} aria-hidden="true" />
                                {t("home.heroBadge")}
                            </span>

                            <span
                                className="d-none d-md-inline-block px-3 py-1 rounded-pill"
                                style={{
                                    backgroundColor: "rgba(21, 55, 47, 0.4)",
                                    backdropFilter: "blur(10px)",
                                    color: "#A7F3D0",
                                    fontSize: "0.8rem",
                                    fontWeight: 600,
                                    border: "1px solid rgba(167, 243, 208, 0.2)",
                                }}
                            >
                                Oriontal
                            </span>
                        </div>

                        {/* Contenu inférieur : Titre, sous-titre, actions directes */}
                        <Row className="align-items-end justify-content-between g-4 w-100 mx-0 af-hero-row">
                            <Col lg={8} xl={6} className="px-0 af-hero-copy">
                                <h1
                                    className="fw-bold text-white mb-3 af-hero-title"
                                    style={{
                                        fontSize: "clamp(2rem, 4.2vw, 3.4rem)",
                                        lineHeight: 1.12,
                                        letterSpacing: "-0.035em",
                                        textShadow: "0 2px 10px rgba(0,0,0,0.3)",
                                    }}
                                >
                                    {t("home.heroTitle")}
                                </h1>

                                <p
                                    className="mb-4 af-hero-lead"
                                    style={{
                                        color: "#E2EDE6",
                                        fontSize: "clamp(0.95rem, 1.4vw, 1.12rem)",
                                        lineHeight: 1.6,
                                        maxWidth: "620px",
                                        textShadow: "0 1px 4px rgba(0,0,0,0.25)",
                                    }}
                                >
                                    {t("home.heroSubtitle")}
                                </p>

                                <div className="d-flex flex-wrap gap-3 af-hero-actions">
                                    <Link
                                        to="/products"
                                        className="text-decoration-none d-inline-flex align-items-center gap-2 rounded-pill px-4 py-3 af-hero-btn"
                                        style={{
                                            backgroundColor: "#FFFFFF",
                                            color: "#15372F",
                                            fontSize: "0.96rem",
                                            fontWeight: 700,
                                            boxShadow: "0 6px 18px rgba(0, 0, 0, 0.25)",
                                            transition: "all 180ms ease",
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = "#F3F8F4";
                                            e.currentTarget.style.transform = "translateY(-1px)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = "#FFFFFF";
                                            e.currentTarget.style.transform = "translateY(0)";
                                        }}
                                    >
                                        <span>{t("home.heroExplore")}</span>
                                        <span style={{ fontSize: "1.1rem", color: "var(--af-accent, #D99B26)" }}>→</span>
                                    </Link>

                                    <Link
                                        to="/register/farmer"
                                        className="text-decoration-none d-inline-flex align-items-center rounded-pill px-4 py-3 af-hero-btn"
                                        style={{
                                            backgroundColor: "rgba(255, 255, 255, 0.15)",
                                            backdropFilter: "blur(10px)",
                                            WebkitBackdropFilter: "blur(10px)",
                                            color: "#FFFFFF",
                                            fontSize: "0.96rem",
                                            fontWeight: 600,
                                            border: "1px solid rgba(255, 255, 255, 0.35)",
                                            transition: "all 180ms ease",
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
                                            e.currentTarget.style.borderColor = "var(--af-accent-light, #F2B84B)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
                                            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.35)";
                                        }}
                                    >
                                        Vendre mes récoltes
                                    </Link>
                                </div>
                            </Col>

                            <Col lg={4} xl={4} className="d-none d-lg-flex justify-content-end px-0 af-hero-guarantee">
                                <div
                                    className="p-3 rounded-4 af-hero-guarantee-card"
                                    style={{
                                        backgroundColor: "rgba(255, 255, 255, 0.12)",
                                        backdropFilter: "blur(14px)",
                                        WebkitBackdropFilter: "blur(14px)",
                                        border: "1px solid rgba(255, 255, 255, 0.2)",
                                        color: "#FFFFFF",
                                        maxWidth: "280px",
                                    }}
                                >
                                    <div
                                        className="fw-bold mb-1"
                                        style={{ color: "var(--af-accent-light, #F2B84B)", fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.06em" }}
                                    >
                                        Garantie AgriFlow
                                    </div>
                                    <div className="small mb-0" style={{ color: "#E8F2EC", lineHeight: 1.5 }}>
                                        Exploitants vérifiés individuellement. Prix directs fixés par les producteurs.
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </div>
            </Container>
        </section>
    );
}
