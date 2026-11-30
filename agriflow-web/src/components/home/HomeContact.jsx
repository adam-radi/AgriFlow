import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Button } from "../common";

/**
 * HomeContact — Espace Contact & Support B2B AgriFlow (Lot 13)
 * Design sobre et épuré inspiré Samsung One UI : informations directes,
 * canaux d'orientation professionnels sans formulaires fictifs.
 */
export default function HomeContact() {
    return (
        <section
            id="contact"
            style={{
                backgroundColor: "var(--af-surface, #FFFFFF)",
                padding: "96px 0",
                borderTop: "1px solid var(--af-border, #E2E9E3)",
            }}
        >
            <Container>
                {/* ── 1. En-tête de section ─────────────────────────────────── */}
                <Row className="justify-content-center mb-5">
                    <Col lg={8} className="text-center">
                        <div
                            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
                            style={{
                                backgroundColor: "var(--af-green-100, #E8F2EC)",
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                letterSpacing: "0.07em",
                                textTransform: "uppercase",
                            }}
                        >
                            📞 Support &amp; Relations Professionnelles
                        </div>

                        <h2
                            className="fw-bold mb-3"
                            style={{
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "clamp(1.9rem, 3.2vw, 2.6rem)",
                                lineHeight: 1.18,
                                letterSpacing: "-0.025em",
                            }}
                        >
                            Une équipe dédiée aux professionnels de la terre.
                        </h2>

                        <p
                            style={{
                                color: "var(--af-ink-600, #68756E)",
                                fontSize: "1.05rem",
                                lineHeight: 1.7,
                                maxWidth: "600px",
                                margin: "0 auto",
                            }}
                        >
                            Que vous soyez exploitant agricole cherchant à valoriser vos récoltes ou acheteur
                            en quête d'approvisionnement régulier, nos conseillers vous accompagnent.
                        </p>
                    </Col>
                </Row>

                {/* ── 2. Deux cartes d'orientation professionnelle ──────────── */}
                <Row className="g-4 mb-5">
                    {/* Carte Producteurs */}
                    <Col md={6}>
                        <div
                            className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            <div>
                                <div
                                    className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                                    style={{
                                        width: "52px",
                                        height: "52px",
                                        backgroundColor: "var(--af-green-100, #E8F2EC)",
                                        fontSize: "1.6rem",
                                    }}
                                >
                                    🌾
                                </div>
                                <div
                                    className="fw-bold mb-1"
                                    style={{
                                        color: "var(--af-green-700, #398565)",
                                        fontSize: "0.78rem",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.06em",
                                    }}
                                >
                                    Exploitants &amp; Coopératives
                                </div>
                                <h3
                                    className="fw-bold mb-3"
                                    style={{
                                        color: "var(--af-green-950, #15372F)",
                                        fontSize: "1.45rem",
                                        lineHeight: 1.25,
                                    }}
                                >
                                    Valorisez vos récoltes en direct
                                </h3>
                                <p
                                    style={{
                                        color: "var(--af-ink-600, #68756E)",
                                        fontSize: "0.95rem",
                                        lineHeight: 1.65,
                                    }}
                                >
                                    Créez votre profil producteur, publiez vos récoltes en quelques minutes et
                                    accédez aux demandes d'acheteurs professionnels sur tout le Royaume.
                                </p>
                            </div>

                            <div className="pt-3">
                                <Button
                                    as={Link}
                                    to="/register/farmer"
                                    variant="primary"
                                    pill
                                    size="md"
                                    className="w-100 w-sm-auto text-center"
                                >
                                    Rejoindre le réseau producteurs →
                                </Button>
                            </div>
                        </div>
                    </Col>

                    {/* Carte Acheteurs */}
                    <Col md={6}>
                        <div
                            className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            <div>
                                <div
                                    className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                                    style={{
                                        width: "52px",
                                        height: "52px",
                                        backgroundColor: "var(--af-green-100, #E8F2EC)",
                                        fontSize: "1.6rem",
                                    }}
                                >
                                    🏪
                                </div>
                                <div
                                    className="fw-bold mb-1"
                                    style={{
                                        color: "var(--af-green-700, #398565)",
                                        fontSize: "0.78rem",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.06em",
                                    }}
                                >
                                    Acheteurs Professionnels
                                </div>
                                <h3
                                    className="fw-bold mb-3"
                                    style={{
                                        color: "var(--af-green-950, #15372F)",
                                        fontSize: "1.45rem",
                                        lineHeight: 1.25,
                                    }}
                                >
                                    Approvisionnez votre établissement
                                </h3>
                                <p
                                    style={{
                                        color: "var(--af-ink-600, #68756E)",
                                        fontSize: "0.95rem",
                                        lineHeight: 1.65,
                                    }}
                                >
                                    Consultez les disponibilités par terroir, transmettez vos demandes de devis et
                                    bénéficiez de conditions commerciales directes producteur.
                                </p>
                            </div>

                            <div className="pt-3">
                                <Button
                                    as={Link}
                                    to="/products"
                                    variant="secondary"
                                    pill
                                    size="md"
                                    className="w-100 w-sm-auto text-center"
                                >
                                    Consulter le catalogue →
                                </Button>
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* ── 3. Coordonnées directes et permanence ─────────────────── */}
                <div
                    className="p-4 p-md-5 rounded-4"
                    style={{
                        backgroundColor: "#15372F",
                        color: "#FFFFFF",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                >
                    <Row className="g-4 align-items-center">
                        <Col lg={4}>
                            <span
                                className="small text-uppercase fw-bold d-block mb-1"
                                style={{ color: "#A7F3D0", letterSpacing: "0.07em" }}
                            >
                                Contact Direct
                            </span>
                            <h4 className="fw-bold text-white mb-2" style={{ fontSize: "1.3rem" }}>
                                Échangez avec un conseiller
                            </h4>
                            <p className="small mb-0" style={{ color: "#E8F2EC", lineHeight: 1.6 }}>
                                Notre équipe basée à Agadir répond à vos questions techniques et commerciales.
                            </p>
                        </Col>

                        <Col lg={8}>
                            <Row className="g-3">
                                <Col sm={4}>
                                    <div
                                        className="p-3 rounded-3 h-100"
                                        style={{ backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                                    >
                                        <div className="small fw-semibold text-white-50 mb-1">E-mail pro</div>
                                        <div className="fw-bold text-white text-break" style={{ fontSize: "0.95rem" }}>
                                            contact@agriflow.ma
                                        </div>
                                    </div>
                                </Col>

                                <Col sm={4}>
                                    <div
                                        className="p-3 rounded-3 h-100"
                                        style={{ backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                                    >
                                        <div className="small fw-semibold text-white-50 mb-1">Bassin principal</div>
                                        <div className="fw-bold text-white" style={{ fontSize: "0.95rem" }}>
                                            Agadir, Souss-Massa
                                        </div>
                                    </div>
                                </Col>

                                <Col sm={4}>
                                    <div
                                        className="p-3 rounded-3 h-100"
                                        style={{ backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                                    >
                                        <div className="small fw-semibold text-white-50 mb-1">Horaires</div>
                                        <div className="fw-bold text-white" style={{ fontSize: "0.95rem" }}>
                                            Lun – Ven · 08h30 – 18h00
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </div>
            </Container>
        </section>
    );
}
