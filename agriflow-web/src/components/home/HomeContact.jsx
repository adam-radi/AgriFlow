import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

/**
 * HomeContact — Espace Contact & Support B2B AgriFlow
 * Formulaire interactif, liens directs fonctionnels et coordonnées sans emojis.
 */
export default function HomeContact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        role: "Acheteur Professionnel",
        message: "",
    });
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (sent) setSent(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
        setSent(true);
        setForm({
            name: "",
            email: "",
            role: "Acheteur Professionnel",
            message: "",
        });
    };

    return (
        <section
            id="contact"
            style={{
                backgroundColor: "var(--af-surface, #FFFFFF)",
                padding: "clamp(48px, 5.5vh, 64px) 0",
                borderTop: "1px solid var(--af-border, #E2E9E3)",
            }}
        >
            <Container>
                {/* ── 1. En-tête de section ─────────────────────────────────── */}
                <Row className="justify-content-center mb-4">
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
                            Support &amp; Relations Professionnelles
                        </div>

                        <h2
                            className="fw-bold mb-3"
                            style={{
                                color: "var(--af-green-950, #15372F)",
                                fontSize: "clamp(1.85rem, 3.2vw, 2.55rem)",
                                lineHeight: 1.18,
                                letterSpacing: "-0.025em",
                            }}
                        >
                            Une équipe dédiée aux professionnels de la terre.
                        </h2>

                        <p
                            style={{
                                color: "var(--af-ink-600, #68756E)",
                                fontSize: "1rem",
                                lineHeight: 1.65,
                                maxWidth: "600px",
                                margin: "0 auto",
                            }}
                        >
                            Exploitant agricole ou acheteur professionnel, envoyez-nous votre demande ou rejoignez directement la plateforme.
                        </p>
                    </Col>
                </Row>

                {/* ── 2. Formulaire de contact + Cartes d'accès direct ─────── */}
                <Row className="g-4 align-items-stretch">
                    {/* Colonne gauche : 2 cartes d'orientation + coordonnées */}
                    <Col lg={5} className="d-flex flex-column gap-3">
                        {/* Carte Producteurs */}
                        <div
                            className="p-4 rounded-4 d-flex flex-column justify-content-between"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                            }}
                        >
                            <div>
                                <div className="d-flex align-items-center gap-3 mb-2">
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                                        style={{
                                            width: "42px",
                                            height: "42px",
                                            backgroundColor: "var(--af-green-100, #E8F2EC)",
                                            color: "var(--af-green-600, #398565)",
                                        }}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                                            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div
                                            className="fw-bold"
                                            style={{
                                                color: "var(--af-green-700, #398565)",
                                                fontSize: "0.72rem",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.06em",
                                            }}
                                        >
                                            Exploitants &amp; Coopératives
                                        </div>
                                        <h3 className="fw-bold mb-0" style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.12rem" }}>
                                            Valorisez vos récoltes en direct
                                        </h3>
                                    </div>
                                </div>
                                <p className="small mb-3" style={{ color: "var(--af-ink-600, #68756E)", lineHeight: 1.55 }}>
                                    Publiez vos volumes disponibles et touchez des acheteurs professionnels sur tout le Royaume.
                                </p>
                            </div>

                            <Link
                                to="/register/farmer"
                                className="btn rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                                style={{
                                    backgroundColor: "#15372F",
                                    color: "#FFFFFF",
                                    fontSize: "0.86rem",
                                    border: "none",
                                }}
                            >
                                <span>Rejoindre le réseau producteurs</span>
                                <span aria-hidden="true">→</span>
                            </Link>
                        </div>

                        {/* Carte Acheteurs */}
                        <div
                            className="p-4 rounded-4 d-flex flex-column justify-content-between"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                            }}
                        >
                            <div>
                                <div className="d-flex align-items-center gap-3 mb-2">
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                                        style={{
                                            width: "42px",
                                            height: "42px",
                                            backgroundColor: "var(--af-green-100, #E8F2EC)",
                                            color: "var(--af-green-600, #398565)",
                                        }}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                                            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                                            <path d="M2 7h20" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div
                                            className="fw-bold"
                                            style={{
                                                color: "var(--af-green-700, #398565)",
                                                fontSize: "0.72rem",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.06em",
                                            }}
                                        >
                                            Hôtels · Restaurants · Grossistes
                                        </div>
                                        <h3 className="fw-bold mb-0" style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.12rem" }}>
                                            Approvisionnement professionnel
                                        </h3>
                                    </div>
                                </div>
                                <p className="small mb-3" style={{ color: "var(--af-ink-600, #68756E)", lineHeight: 1.55 }}>
                                    Consultez les disponibilités par terroir et passez vos commandes en circuit court.
                                </p>
                            </div>

                            <Link
                                to="/register/client"
                                className="btn rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                                style={{
                                    backgroundColor: "#398565",
                                    color: "#FFFFFF",
                                    fontSize: "0.86rem",
                                    border: "none",
                                }}
                            >
                                <span>Ouvrir un compte acheteur</span>
                                <span aria-hidden="true">→</span>
                            </Link>
                        </div>

                        {/* Coordonnées directes */}
                        <div
                            className="p-3 px-4 rounded-4 d-flex flex-wrap justify-content-between align-items-center gap-2"
                            style={{
                                backgroundColor: "#15372F",
                                color: "#E8F2EC",
                                fontSize: "0.82rem",
                            }}
                        >
                            <a href="mailto:contact@agriflow.ma" style={{ color: "#FFFFFF", fontWeight: 600, textDecoration: "none" }}>
                                contact@agriflow.ma
                            </a>
                            <span style={{ color: "#A7F3D0" }}>Agadir, Maroc · Lun – Ven 08h30 – 18h00</span>
                        </div>
                    </Col>

                    {/* Colonne droite : Formulaire de contact B2B */}
                    <Col lg={7}>
                        <div
                            className="p-4 p-md-5 rounded-4 h-100"
                            style={{
                                backgroundColor: "var(--af-canvas, #F6F8F5)",
                                border: "1px solid var(--af-border, #E2E9E3)",
                            }}
                        >
                            <h3 className="fw-bold mb-2" style={{ color: "var(--af-green-950, #15372F)", fontSize: "1.35rem" }}>
                                Envoyer un message à notre équipe
                            </h3>
                            <p className="small mb-4" style={{ color: "var(--af-ink-600, #68756E)" }}>
                                Réponse sous 24h ouvrées pour toute demande de partenariat, devis ou support.
                            </p>

                            {sent && (
                                <div
                                    className="p-3 rounded-3 mb-4 small fw-semibold"
                                    style={{
                                        backgroundColor: "#E8F2EC",
                                        color: "#15372F",
                                        border: "1px solid #398565",
                                    }}
                                >
                                    Message envoyé avec succès. Un conseiller AgriFlow vous contactera très prochainement.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                                <Row className="g-3">
                                    <Col sm={6}>
                                        <label className="form-label small fw-semibold" style={{ color: "#15372F" }}>
                                            Nom ou Entreprise
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control rounded-3"
                                            placeholder="Ex: Domaine Souss / Hôtel Atlas"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Col>
                                    <Col sm={6}>
                                        <label className="form-label small fw-semibold" style={{ color: "#15372F" }}>
                                            Email professionnel
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control rounded-3"
                                            placeholder="contact@entreprise.ma"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Col>
                                </Row>

                                <div>
                                    <label className="form-label small fw-semibold" style={{ color: "#15372F" }}>
                                        Vous êtes
                                    </label>
                                    <select
                                        name="role"
                                        className="form-select rounded-3"
                                        value={form.role}
                                        onChange={handleChange}
                                    >
                                        <option value="Acheteur Professionnel">Acheteur Professionnel (Restaurant, Hôtel, Grossiste)</option>
                                        <option value="Agriculteur / Coopérative">Agriculteur / Coopérative</option>
                                        <option value="Partenaire Logistique">Partenaire Logistique</option>
                                        <option value="Autre">Autre demande</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="form-label small fw-semibold" style={{ color: "#15372F" }}>
                                        Votre message
                                    </label>
                                    <textarea
                                        name="message"
                                        rows={3}
                                        className="form-control rounded-3"
                                        placeholder="Décrivez vos besoins en approvisionnement, volumes ou questions..."
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        className="btn rounded-pill px-4 py-2 fw-bold w-100 w-sm-auto"
                                        style={{
                                            backgroundColor: "#15372F",
                                            color: "#FFFFFF",
                                            border: "none",
                                            fontSize: "0.92rem",
                                        }}
                                    >
                                        Envoyer la demande →
                                    </button>
                                </div>
                            </form>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
