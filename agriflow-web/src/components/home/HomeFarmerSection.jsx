import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const ADVANTAGES = [
    {
        emoji: "🌱",
        title: "Vendez directement aux professionnels",
        desc: "Publiez vos récoltes et touchez des restaurants, grossistes et grandes surfaces sans intermédiaire.",
    },
    {
        emoji: "💰",
        title: "Fixez vos propres prix",
        desc: "Définissez vos tarifs en MAD au kilo, à la cagette ou à la palette selon vos coûts réels de production.",
    },
    {
        emoji: "📊",
        title: "Gérez votre visibilité",
        desc: "Activez ou désactivez vos annonces en temps réel, ajustez vos stocks disponibles et vos zones de livraison.",
    },
    {
        emoji: "📦",
        title: "Recevez des demandes B2B",
        desc: "Les acheteurs professionnels vous envoient des demandes de devis directement depuis la plateforme.",
    },
];

export default function HomeFarmerSection() {
    return (
        <section
            id="farmers"
            style={{
                backgroundColor: "var(--af-canvas, #F6F8F5)",
                padding: "88px 0",
                borderTop: "1px solid var(--af-border, #E2E9E3)",
            }}
        >
            <Container>
                {/* Header */}
                <Row className="justify-content-center mb-5 af-farmer-header">
                    <Col lg={8} className="text-center">
                        <div
                            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 af-farmer-eyebrow"
                            style={{
                                backgroundColor: "var(--af-green-100, #E8F2EC)",
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                letterSpacing: "0.07em",
                                textTransform: "uppercase",
                            }}
                        >
                            🌿 Espace Agriculteurs &amp; Coopératives
                        </div>

                        <h2
                            className="fw-bold mb-3"
                            style={{
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "clamp(1.9rem, 3.2vw, 2.6rem)",
                                lineHeight: 1.18,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            Commercialisez vos récoltes directement.
                        </h2>

                        <p
                            style={{
                                color: "var(--af-ink-600, #68756E)",
                                fontSize: "1.05rem",
                                lineHeight: 1.75,
                                maxWidth: "580px",
                                margin: "0 auto",
                            }}
                        >
                            AgriFlow donne aux exploitants et coopératives marocains une vitrine numérique
                            pour publier leurs productions et recevoir des commandes B2B sans dépendre des négociants informels.
                        </p>
                    </Col>
                </Row>

                {/* Advantage Cards */}
                <Row className="g-4 mb-5">
                    {ADVANTAGES.map((adv) => (
                        <Col md={6} lg={3} key={adv.title}>
                            <div
                                className="h-100 p-4 rounded-4"
                                style={{
                                    backgroundColor: "#FFFFFF",
                                    border: "1px solid var(--af-border, #E2E9E3)",
                                    boxShadow: "0 2px 12px rgba(21,55,47,0.05)",
                                    transition: "box-shadow 0.2s",
                                }}
                            >
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                                    style={{
                                        width: "52px",
                                        height: "52px",
                                        backgroundColor: "var(--af-canvas, #F6F8F5)",
                                        fontSize: "1.6rem",
                                        border: "1px solid var(--af-border, #E2E9E3)",
                                    }}
                                >
                                    {adv.emoji}
                                </div>
                                <div
                                    className="fw-bold mb-2"
                                    style={{
                                        color: "var(--af-green-950, #15372F)",
                                        fontSize: "0.97rem",
                                        lineHeight: 1.35,
                                    }}
                                >
                                    {adv.title}
                                </div>
                                <div
                                    className="small"
                                    style={{
                                        color: "var(--af-ink-600, #68756E)",
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {adv.desc}
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>

                {/* CTA + Stats */}
                <Row className="justify-content-center">
                    <Col lg={10}>
                        <div
                            className="rounded-4 p-4 p-md-5"
                            style={{
                                backgroundColor: "var(--af-green-950, #15372F)",
                                color: "#FFFFFF",
                                display: "flex",
                                flexWrap: "wrap",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "24px",
                            }}
                        >
                            {/* Stats */}
                            <div
                                style={{
                                    display: "flex",
                                    gap: "40px",
                                    flexWrap: "wrap",
                                }}
                            >
                                {[
                                    { value: "0%", label: "Commission cachée" },
                                    { value: "< 24h", label: "Délai de validation" },
                                    { value: "12 régions", label: "Couverture nationale" },
                                ].map((stat) => (
                                    <div key={stat.label}>
                                        <div
                                            className="fw-bold"
                                            style={{ fontSize: "1.5rem", lineHeight: 1.1, color: "#A7F3D0" }}
                                        >
                                            {stat.value}
                                        </div>
                                        <div className="small" style={{ color: "#B8CFC3", marginTop: "2px" }}>
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <Link
                                to="/register/farmer"
                                className="d-inline-flex align-items-center gap-2 fw-bold text-decoration-none rounded-pill px-4 py-3"
                                style={{
                                    backgroundColor: "var(--af-green-600, #398565)",
                                    color: "#FFFFFF",
                                    fontSize: "0.97rem",
                                    whiteSpace: "nowrap",
                                    border: "none",
                                    transition: "opacity 0.2s",
                                }}
                            >
                                🌱 Proposer mes récoltes
                                <span>→</span>
                            </Link>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
