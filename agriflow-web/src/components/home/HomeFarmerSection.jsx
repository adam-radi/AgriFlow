import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const ADVANTAGES = [
    {
        num: "01",
        title: "Vente directe B2B",
        desc: "Publiez vos récoltes auprès de restaurants, hôtels et grossistes sans intermédiaire.",
    },
    {
        num: "02",
        title: "Tarifs libres en MAD",
        desc: "Fixez vos prix au kilo, à la cagette ou au lot selon vos coûts réels.",
    },
    {
        num: "03",
        title: "Stocks en temps réel",
        desc: "Activez vos disponibilités, récoltes prévisionnelles et zones de livraison.",
    },
    {
        num: "04",
        title: "Demandes & devis directs",
        desc: "Négociez et confirmez vos commandes professionnelles depuis votre espace.",
    },
];

export default function HomeFarmerSection() {
    return (
        <section
            id="farmers"
            style={{
                backgroundColor: "var(--af-canvas, #F6F8F5)",
                padding: "clamp(48px, 5.5vh, 68px) 0",
                borderTop: "1px solid var(--af-border, #E2E9E3)",
            }}
        >
            <Container>
                <Row className="align-items-center g-4 g-lg-5">
                    {/* Colonne gauche : Proposition de valeur + Bloc d'action */}
                    <Col lg={5}>
                        <div
                            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 af-farmer-eyebrow"
                            style={{
                                backgroundColor: "var(--af-green-100, #E8F2EC)",
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "0.74rem",
                                fontWeight: 700,
                                letterSpacing: "0.07em",
                                textTransform: "uppercase",
                            }}
                        >
                            <span
                                style={{
                                    width: "6px",
                                    height: "6px",
                                    borderRadius: "50%",
                                    backgroundColor: "var(--af-accent, #D99B26)",
                                }}
                                aria-hidden="true"
                            />
                            Espace Agriculteurs &amp; Coopératives
                        </div>

                        <h2
                            className="fw-bold mb-3"
                            style={{
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                                lineHeight: 1.15,
                                letterSpacing: "-0.025em",
                            }}
                        >
                            Commercialisez vos récoltes en circuit court.
                        </h2>

                        <p
                            className="mb-4"
                            style={{
                                color: "var(--af-ink-600, #65736B)",
                                fontSize: "0.97rem",
                                lineHeight: 1.6,
                            }}
                        >
                            Une vitrine B2B claire pour publier vos productions, maîtriser vos marges et répondre aux acheteurs professionnels.
                        </p>

                        <div
                            className="rounded-4 p-4"
                            style={{
                                backgroundColor: "var(--af-green-950, #15372F)",
                                color: "#FFFFFF",
                            }}
                        >
                            <div className="d-flex justify-content-between gap-3 mb-3 flex-wrap">
                                {[
                                    { value: "0%", label: "Commission cachée" },
                                    { value: "< 24h", label: "Validation" },
                                    { value: "12 régions", label: "Couverture" },
                                ].map((stat) => (
                                    <div key={stat.label}>
                                        <div
                                            className="fw-bold"
                                            style={{ fontSize: "1.25rem", lineHeight: 1.1, color: "var(--af-accent-light, #F2B84B)" }}
                                        >
                                            {stat.value}
                                        </div>
                                        <div className="small" style={{ color: "#D5E4DC", fontSize: "0.78rem" }}>
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Link
                                to="/register/farmer"
                                className="d-inline-flex align-items-center justify-content-center gap-2 fw-bold text-decoration-none rounded-pill px-4 py-2 w-100"
                                style={{
                                    backgroundColor: "var(--af-surface, #FFFFFF)",
                                    color: "var(--af-green-950, #15372F)",
                                    fontSize: "0.92rem",
                                }}
                            >
                                <span>Proposer mes récoltes</span>
                                <span style={{ color: "var(--af-accent, #D99B26)" }} aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </Col>

                    {/* Colonne droite : Grille 2x2 des atouts producteurs */}
                    <Col lg={7}>
                        <Row className="g-3">
                            {ADVANTAGES.map((adv) => (
                                <Col sm={6} key={adv.num}>
                                    <div
                                        className="h-100 p-4 rounded-4 af-card-hover"
                                        style={{
                                            backgroundColor: "var(--af-surface, #FFFFFF)",
                                            border: "1px solid var(--af-border, #E2E9E3)",
                                            boxShadow: "0 2px 10px rgba(21,55,47,0.04)",
                                        }}
                                    >
                                        <div className="d-flex align-items-center justify-content-between mb-3">
                                            <span
                                                className="fw-bold"
                                                style={{
                                                    color: "var(--af-accent, #D99B26)",
                                                    fontSize: "0.82rem",
                                                    letterSpacing: "0.06em",
                                                }}
                                            >
                                                {adv.num}
                                            </span>
                                            <span
                                                className="rounded-pill px-2 py-1"
                                                style={{
                                                    backgroundColor: "var(--af-green-50, #F3F8F4)",
                                                    color: "var(--af-green-700, #2D7356)",
                                                    fontSize: "0.7rem",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Producteur
                                            </span>
                                        </div>
                                        <h3
                                            className="fw-bold mb-2"
                                            style={{
                                                color: "var(--af-green-950, #15372F)",
                                                fontSize: "1rem",
                                                lineHeight: 1.3,
                                            }}
                                        >
                                            {adv.title}
                                        </h3>
                                        <p
                                            className="small mb-0"
                                            style={{
                                                color: "var(--af-ink-600, #65736B)",
                                                lineHeight: 1.55,
                                            }}
                                        >
                                            {adv.desc}
                                        </p>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
