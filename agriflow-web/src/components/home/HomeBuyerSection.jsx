import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./HomeBuyerSection.css";

const BUYER_PRODUCE_IMG =
    "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1000&q=85";

const BUYER_BENEFITS = [
    {
        num: "01",
        title: "Traçabilité par exploitation",
        desc: "Producteur, terroir et date de récolte visibles sur chaque lot.",
    },
    {
        num: "02",
        title: "Prix nets au conditionnement",
        desc: "Tarifs clairs en MAD au pack ou au kilo, fixés en direct.",
    },
    {
        num: "03",
        title: "Logistique groupée et suivie",
        desc: "Tournées optimisées par zone pour préserver la fraîcheur.",
    },
];

const BUYER_PROFILES = [
    { title: "Épiceries & Primeurs", tag: "Lots calibrés" },
    { title: "Restaurateurs & Traiteurs", tag: "Direct terroir" },
    { title: "Marchés & Grossistes", tag: "Gros volumes" },
];

/**
 * HomeBuyerSection — Section Acheteurs Professionnels (#buyers)
 * Composition 50% texte / 50% visuel, palette 60/30/10, hauteur <= 100vh.
 */
export default function HomeBuyerSection() {
    return (
        <section id="buyers" className="af-buyers" aria-labelledby="af-buyers-title">
            <Container>
                <div className="af-buyers__grid">
                    {/* Colonne texte (50%) */}
                    <div className="af-buyers__content">
                        <div className="af-buyers__eyebrow">
                            <span className="af-buyers__eyebrow-dot" aria-hidden="true" />
                            <span>Sourcing Professionnel Direct</span>
                        </div>

                        <h2 id="af-buyers-title" className="af-buyers__title">
                            Simplifiez vos achats agricoles sans intermédiaires.
                        </h2>

                        <p className="af-buyers__lead">
                            Consultez les disponibilités réelles des terroirs marocains et passez vos commandes B2B en toute transparence.
                        </p>

                        <div className="af-buyers__benefits" role="list">
                            {BUYER_BENEFITS.map((item) => (
                                <div key={item.num} className="af-buyers__benefit" role="listitem">
                                    <span className="af-buyers__benefit-num">{item.num}</span>
                                    <div>
                                        <div className="af-buyers__benefit-title">{item.title}</div>
                                        <div className="af-buyers__benefit-desc">{item.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="af-buyers__actions">
                            <Link to="/register/client" className="af-buyers__cta af-buyers__cta--primary">
                                <span>Créer un compte Acheteur Pro</span>
                                <span className="af-buyers__cta-arrow" aria-hidden="true">→</span>
                            </Link>
                            <Link to="/products" className="af-buyers__cta af-buyers__cta--secondary">
                                Consulter les récoltes
                            </Link>
                        </div>
                    </div>

                    {/* Colonne visuelle (50%) */}
                    <div className="af-buyers__visual">
                        <div className="af-buyers__frame">
                            <img
                                src={BUYER_PRODUCE_IMG}
                                alt="Produits agricoles frais destinés aux acheteurs professionnels"
                                loading="lazy"
                                className="af-buyers__img"
                            />
                        </div>

                        <div className="af-buyers__profiles" aria-label="Profils d'acheteurs professionnels">
                            {BUYER_PROFILES.map((profile) => (
                                <div key={profile.title} className="af-buyers__profile">
                                    <span className="af-buyers__profile-tag">{profile.tag}</span>
                                    <span className="af-buyers__profile-title">{profile.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
