import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./HomeFarmerSection.css";

const FARMER_FIELD_IMG =
    "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&q=85";

const ADVANTAGES = [
    { label: "Vente directe", desc: "Restaurants et grossistes sans intermédiaire." },
    { label: "Prix libres", desc: "Tarifs en MAD fixés par vos soins." },
    { label: "Visibilité maîtrisée", desc: "Stocks et zones ajustés en temps réel." },
    { label: "Demandes B2B", desc: "Devis reçus directement sur la plateforme." },
];

const METRICS = [
    { value: "0%", label: "Commission cachée" },
    { value: "< 24h", label: "Délai de validation" },
    { value: "12 régions", label: "Couverture nationale" },
];

/**
 * HomeFarmerSection — Section Producteur (#farmers)
 * Composition 50% visuel / 50% texte, palette 60/30/10, hauteur <= 90vh.
 */
export default function HomeFarmerSection() {
    return (
        <section id="farmers" className="af-farmers" aria-labelledby="af-farmers-title">
            <Container>
                <div className="af-farmers__grid">
                    {/* Colonne visuelle (50%) */}
                    <div className="af-farmers__visual">
                        <div className="af-farmers__frame">
                            <img
                                src={FARMER_FIELD_IMG}
                                alt="Exploitation agricole marocaine partenaire AgriFlow"
                                loading="lazy"
                                className="af-farmers__img"
                            />
                        </div>

                        <div className="af-farmers__metrics" aria-label="Engagements producteurs">
                            {METRICS.map((m) => (
                                <div key={m.label} className="af-farmers__metric">
                                    <span className="af-farmers__metric-val">{m.value}</span>
                                    <span className="af-farmers__metric-lbl">{m.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Colonne texte & action (50%) */}
                    <div className="af-farmers__content">
                        <div className="af-farmers__eyebrow">
                            <span className="af-farmers__eyebrow-dot" aria-hidden="true" />
                            <span>Espace Agriculteurs &amp; Coopératives</span>
                        </div>

                        <h2 id="af-farmers-title" className="af-farmers__title">
                            Commercialisez vos récoltes directement.
                        </h2>

                        <p className="af-farmers__lead">
                            Une vitrine numérique pour publier vos productions et recevoir des commandes B2B sans intermédiaire.
                        </p>

                        <dl className="af-farmers__points">
                            {ADVANTAGES.map((item) => (
                                <div key={item.label} className="af-farmers__point">
                                    <dt>{item.label}</dt>
                                    <dd>{item.desc}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="af-farmers__actions">
                            <Link to="/register/farmer" className="af-farmers__cta">
                                <span>Proposer mes récoltes</span>
                                <span className="af-farmers__cta-arrow" aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
