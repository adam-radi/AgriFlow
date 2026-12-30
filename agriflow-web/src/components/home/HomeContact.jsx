import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import ENDPOINTS from "../../api/endpoints";
import "./HomeContact.css";

/**
 * HomeContact — Section Contact & Support B2B (#contact)
 * Design moderne 60/30/10, compact (<= 100vh), formulaire interactif et accès directs.
 */
export default function HomeContact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        role: "Acheteur Professionnel",
        message: "",
    });
    const [sent, setSent] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (sent) setSent(false);
        if (error) setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

        setSending(true);
        setError(null);

        try {
            await axiosClient.post(ENDPOINTS.CONTACT, form);
            setSent(true);
            setForm({
                name: "",
                email: "",
                role: "Acheteur Professionnel",
                message: "",
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Impossible d'envoyer le message pour le moment. Veuillez réessayer."
            );
        } finally {
            setSending(false);
        }
    };

    return (
        <section id="contact" className="af-contact" aria-labelledby="af-contact-title">
            <Container>
                <div className="af-contact__grid">
                    {/* Colonne gauche : Identité support + accès directs + coordonnées */}
                    <div className="af-contact__info">
                        <div>
                            <div className="af-contact__eyebrow">
                                <span className="af-contact__eyebrow-dot" aria-hidden="true" />
                                <span>Support &amp; Relations Professionnelles</span>
                            </div>

                            <h2 id="af-contact-title" className="af-contact__title">
                                Une équipe dédiée aux professionnels de la terre.
                            </h2>

                            <p className="af-contact__lead">
                                Exploitant agricole ou acheteur professionnel, envoyez-nous votre demande ou rejoignez directement la plateforme.
                            </p>
                        </div>

                        <div className="af-contact__routes">
                            <Link to="/register/farmer" className="af-contact__route">
                                <div>
                                    <span className="af-contact__route-kicker">Exploitants &amp; Coopératives</span>
                                    <span className="af-contact__route-title">Rejoindre le réseau producteurs</span>
                                </div>
                                <span className="af-contact__route-arrow" aria-hidden="true">→</span>
                            </Link>

                            <Link to="/register/client" className="af-contact__route">
                                <div>
                                    <span className="af-contact__route-kicker">Hôtels · Restaurants · Grossistes</span>
                                    <span className="af-contact__route-title">Ouvrir un compte acheteur</span>
                                </div>
                                <span className="af-contact__route-arrow" aria-hidden="true">→</span>
                            </Link>
                        </div>

                        <div className="af-contact__direct">
                            <a href="mailto:contact@agriflow.ma" className="af-contact__mail">
                                contact@agriflow.ma
                            </a>
                            <span className="af-contact__hours">
                                Agadir, Maroc · Lun – Ven 08h30 – 18h00
                            </span>
                        </div>
                    </div>

                    {/* Colonne droite : Formulaire de contact B2B */}
                    <div className="af-contact__card">
                        <div className="af-contact__card-head">
                            <h3 className="af-contact__card-title">Envoyer un message à notre équipe</h3>
                            <p className="af-contact__card-sub">
                                Réponse sous 24h ouvrées pour toute demande de partenariat, devis ou support.
                            </p>
                        </div>

                        {sent && (
                            <div className="af-contact__alert" role="status">
                                Message envoyé avec succès. Un conseiller AgriFlow vous contactera très prochainement.
                            </div>
                        )}

                        {error && (
                            <div
                                className="af-contact__alert"
                                role="alert"
                                style={{
                                    backgroundColor: "#FFF0EF",
                                    color: "#B42318",
                                    borderColor: "#FECDCA",
                                }}
                            >
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="af-contact__form">
                            <Row className="g-3">
                                <Col sm={6}>
                                    <label className="af-contact__label" htmlFor="contact-name">
                                        Nom ou Entreprise
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        className="form-control af-contact__input"
                                        placeholder="Ex: Domaine Souss / Hôtel Atlas"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </Col>
                                <Col sm={6}>
                                    <label className="af-contact__label" htmlFor="contact-email">
                                        Email professionnel
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        className="form-control af-contact__input"
                                        placeholder="contact@entreprise.ma"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Col>
                            </Row>

                            <div>
                                <label className="af-contact__label" htmlFor="contact-role">
                                    Vous êtes
                                </label>
                                <select
                                    id="contact-role"
                                    name="role"
                                    className="form-select af-contact__input"
                                    value={form.role}
                                    onChange={handleChange}
                                >
                                    <option value="Acheteur Professionnel">
                                        Acheteur Professionnel (Restaurant, Hôtel, Grossiste)
                                    </option>
                                    <option value="Agriculteur / Coopérative">
                                        Agriculteur / Coopérative
                                    </option>
                                    <option value="Partenaire Logistique">
                                        Partenaire Logistique
                                    </option>
                                    <option value="Autre">Autre demande</option>
                                </select>
                            </div>

                            <div>
                                <label className="af-contact__label" htmlFor="contact-message">
                                    Votre message
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows={3}
                                    className="form-control af-contact__input"
                                    placeholder="Décrivez vos besoins en approvisionnement, volumes ou questions..."
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="pt-1">
                                <button type="submit" className="af-contact__submit" disabled={sending}>
                                    <span>{sending ? "Envoi en cours..." : "Envoyer la demande"}</span>
                                    <span className="af-contact__submit-arrow" aria-hidden="true">→</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Container>
        </section>
    );
}
