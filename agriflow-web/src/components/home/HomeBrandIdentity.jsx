import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import logoImg from "../../assets/logo.png";

/**
 * HomeBrandIdentity — Section 2 de la page d'accueil (Lot 13 / Refonte)
 * Design créatif, sobre et épuré : fond clair (#FFFFFF), aucune icône/emoji kitsch,
 * typographie éditoriale haut de gamme, deux cartes asymétriques Producteurs / Acheteurs.
 */
export default function HomeBrandIdentity() {
    return (
        <section
            id="brand-identity"
            style={{
                backgroundColor: "#FFFFFF",
                padding: "88px 0 96px",
                borderBottom: "1px solid var(--af-border, #E2E9E3)",
                position: "relative",
            }}
        >
            <Container>
                {/* ── 1. En-tête éditorial ──────────────────────────────────── */}
                <Row className="justify-content-center mb-5">
                    <Col lg={9} className="text-center">
                        <div
                            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                                color: "var(--af-green-900, #194638)",
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                            }}
                        >
                            CIRCUIT COURT AGRICOLE · ROYAUME DU MAROC
                        </div>

                        <h2
                            className="fw-bold mb-3"
                            style={{
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "clamp(2rem, 3.6vw, 2.85rem)",
                                lineHeight: 1.15,
                                letterSpacing: "-0.03em",
                            }}
                        >
                            La passerelle directe entre les terroirs et les professionnels.
                        </h2>

                        <p
                            style={{
                                color: "var(--af-ink-600, #68756E)",
                                fontSize: "1.08rem",
                                lineHeight: 1.7,
                                maxWidth: "660px",
                                margin: "0 auto",
                            }}
                        >
                            AgriFlow digitalise les filières maraîchères et fruitières marocaines pour éliminer
                            les intermédiaires spéculatifs et garantir un échange commercial juste et transparent.
                        </p>
                    </Col>
                </Row>

                {/* ── 2. Deux cartes d'orientation asymétriques ─────────────── */}
                <Row className="g-4 mb-5 align-items-stretch">
                    {/* Carte 01 : Pour les Exploitants & Coopératives */}
                    <Col lg={6}>
                        <div
                            className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between transition-all"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                                position: "relative",
                            }}
                        >
                            <div>
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <span
                                        className="fw-bold"
                                        style={{
                                            fontSize: "0.78rem",
                                            letterSpacing: "0.1em",
                                            textTransform: "uppercase",
                                            color: "var(--af-green-700, #398565)",
                                        }}
                                    >
                                        01 · Production Directe
                                    </span>
                                    <span
                                        className="px-2 py-0.5 rounded-pill small fw-semibold"
                                        style={{
                                            backgroundColor: "#FFFFFF",
                                            border: "1px solid var(--af-border, #E2E9E3)",
                                            color: "var(--af-green-950, #15372F)",
                                            fontSize: "0.72rem",
                                        }}
                                    >
                                        Exploitants &amp; Coopératives
                                    </span>
                                </div>

                                <h3
                                    className="fw-bold mb-3"
                                    style={{
                                        color: "var(--af-green-950, #15372F)",
                                        fontSize: "1.55rem",
                                        lineHeight: 1.25,
                                        letterSpacing: "-0.02em",
                                    }}
                                >
                                    Vendez vos récoltes au juste prix, sans intermédiaire.
                                </h3>

                                <p
                                    className="mb-4"
                                    style={{
                                        color: "var(--af-ink-600, #68756E)",
                                        fontSize: "0.95rem",
                                        lineHeight: 1.65,
                                    }}
                                >
                                    Publiez vos volumes disponibles, définissez librement vos tarifs au kilo ou au lot,
                                    et recevez directement les demandes des professionnels sans commission cachée.
                                </p>

                                {/* Points clés sous forme de tags épurés (sans icônes) */}
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {[
                                        "Fixation libre des prix",
                                        "Zéro commission cachée",
                                        "Accès direct restaurants & grossistes",
                                        "Règlement direct convenu",
                                    ].map((tag) => (
                                        <span
                                            key={tag}
                                            style={{
                                                fontSize: "0.78rem",
                                                fontWeight: 600,
                                                color: "var(--af-green-900, #194638)",
                                                backgroundColor: "#FFFFFF",
                                                padding: "6px 12px",
                                                borderRadius: "999px",
                                                border: "1px solid var(--af-border, #E2E9E3)",
                                            }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-3 border-top" style={{ borderColor: "var(--af-border, #E2E9E3)" }}>
                                <Link
                                    to="/register/farmer"
                                    className="btn rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                                    style={{
                                        backgroundColor: "var(--af-green-950, #15372F)",
                                        color: "#FFFFFF",
                                        fontSize: "0.92rem",
                                        border: "none",
                                    }}
                                >
                                    <span>Rejoindre le réseau producteurs</span>
                                    <span>→</span>
                                </Link>
                            </div>
                        </div>
                    </Col>

                    {/* Carte 02 : Pour les Acheteurs Professionnels */}
                    <Col lg={6}>
                        <div
                            className="p-4 p-md-5 rounded-4 h-100 d-flex flex-column justify-content-between transition-all"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                                position: "relative",
                            }}
                        >
                            <div>
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <span
                                        className="fw-bold"
                                        style={{
                                            fontSize: "0.78rem",
                                            letterSpacing: "0.1em",
                                            textTransform: "uppercase",
                                            color: "var(--af-green-700, #398565)",
                                        }}
                                    >
                                        02 · Sourcing B2B
                                    </span>
                                    <span
                                        className="px-2 py-0.5 rounded-pill small fw-semibold"
                                        style={{
                                            backgroundColor: "#FFFFFF",
                                            border: "1px solid var(--af-border, #E2E9E3)",
                                            color: "var(--af-green-950, #15372F)",
                                            fontSize: "0.72rem",
                                        }}
                                    >
                                        Commerces &amp; Restauration
                                    </span>
                                </div>

                                <h3
                                    className="fw-bold mb-3"
                                    style={{
                                        color: "var(--af-green-950, #15372F)",
                                        fontSize: "1.55rem",
                                        lineHeight: 1.25,
                                        letterSpacing: "-0.02em",
                                    }}
                                >
                                    Approvisionnez votre établissement directement à la source.
                                </h3>

                                <p
                                    className="mb-4"
                                    style={{
                                        color: "var(--af-ink-600, #68756E)",
                                        fontSize: "0.95rem",
                                        lineHeight: 1.65,
                                    }}
                                >
                                    Restaurants, épiceries fines, grandes surfaces et demi-grossistes : commandez
                                    des lots calibrés en provenance directe des exploitations du Souss, Saïss, Gharb et Haouz.
                                </p>

                                {/* Points clés sous forme de tags épurés (sans icônes) */}
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {[
                                        "Traçabilité par exploitation",
                                        "Conditionnements par caisses & palettes",
                                        "Demandes de cotation directes",
                                        "Frais de transport optimisés",
                                    ].map((tag) => (
                                        <span
                                            key={tag}
                                            style={{
                                                fontSize: "0.78rem",
                                                fontWeight: 600,
                                                color: "var(--af-green-900, #194638)",
                                                backgroundColor: "#FFFFFF",
                                                padding: "6px 12px",
                                                borderRadius: "999px",
                                                border: "1px solid var(--af-border, #E2E9E3)",
                                            }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-3 border-top" style={{ borderColor: "var(--af-border, #E2E9E3)" }}>
                                <Link
                                    to="/products"
                                    className="btn btn-outline-dark rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                                    style={{
                                        borderColor: "var(--af-border, #CBD7CE)",
                                        color: "var(--af-green-950, #15372F)",
                                        fontSize: "0.92rem",
                                        backgroundColor: "#FFFFFF",
                                    }}
                                >
                                    <span>Explorer le catalogue des récoltes</span>
                                    <span>→</span>
                                </Link>
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* ── 3. Bandeau synthétique 3 piliers (sans icônes) ────────── */}
                <div
                    className="p-4 rounded-4"
                    style={{
                        backgroundColor: "#FFFFFF",
                        border: "1px solid var(--af-border, #E2E9E3)",
                    }}
                >
                    <Row className="g-4 text-center text-md-start align-items-center">
                        <Col md={4} className="border-end-md">
                            <div className="pe-md-3">
                                <div
                                    className="fw-bold mb-1"
                                    style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.05rem" }}
                                >
                                    Circuit Court Intégral
                                </div>
                                <p className="mb-0 small text-muted" style={{ lineHeight: 1.55 }}>
                                    Relation contractuelle et commerciale directe entre producteurs et acheteurs professionnels.
                                </p>
                            </div>
                        </Col>

                        <Col md={4} className="border-end-md">
                            <div className="px-md-3">
                                <div
                                    className="fw-bold mb-1"
                                    style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.05rem" }}
                                >
                                    Exploitants Vérifiés
                                </div>
                                <p className="mb-0 small text-muted" style={{ lineHeight: 1.55 }}>
                                    Chaque exploitation et lot répertorié fait l'objet d'un contrôle rigoureux de notre équipe.
                                </p>
                            </div>
                        </Col>

                        <Col md={4}>
                            <div className="ps-md-3">
                                <div
                                    className="fw-bold mb-1"
                                    style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.05rem" }}
                                >
                                    Tarifs Fixés à la Source
                                </div>
                                <p className="mb-0 small text-muted" style={{ lineHeight: 1.55 }}>
                                    Des prix nets en MAD établis directement par les exploitants selon la réalité des récoltes.
                                </p>
                            </div>
                        </Col>
                    </Row>
                </div>
            </Container>
        </section>
    );
}
