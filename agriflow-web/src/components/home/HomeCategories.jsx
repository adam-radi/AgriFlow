import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { SectionHeader } from "../common";
import "./HomeCategories.css";

const SECTORS = [
    {
        slug: "agrumes",
        title: "Agrumes & Vergers",
        description: "Oranges, clémentines de Berkane, citrons et fruits de saison gorgés de soleil.",
        region: "Souss-Massa & Gharb",
        tag: "Filière 01",
        image: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=700&q=85",
    },
    {
        slug: "huiles",
        title: "Huiles d'Olive & Argan",
        description: "Huiles d'olive extra-vierges de terroir et huile d'argan pure pressée à froid.",
        region: "Meknès, Taza & Taroudant",
        tag: "Filière 02",
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=700&q=85",
    },
    {
        slug: "maraichage",
        title: "Maraîchage & Primeurs",
        description: "Tomates, poivrons, courgettes et oignons récoltés à maturité optimale.",
        region: "Chtouka & Saïss",
        tag: "Filière 03",
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=700&q=85",
    },
    {
        slug: "terroir",
        title: "Terroir & Légumineuses",
        description: "Dattes Medjool, amandes de l'Atlas, safran pur et légumineuses de tradition.",
        region: "Drâa-Tafilalet & Atlas",
        tag: "Filière 04",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700&q=85",
    },
];

/**
 * HomeCategories — Filières agricoles régionales du Maroc
 * Design moderne 60/30/10, cartes interactives redirigeant vers le catalogue produits.
 */
export default function HomeCategories() {
    return (
        <section id="categories" className="af-home-cats">
            <Container>
                <SectionHeader
                    eyebrow="Filières Agricoles du Maroc"
                    title="Les terroirs et productions régionales"
                    subtitle="Naviguez au cœur des bassins agricoles du Royaume pour approvisionner votre établissement."
                    align="center"
                    className="mb-4 af-home-cats__header"
                />

                <Row className="g-4 af-home-cats__row">
                    {SECTORS.map((sector) => (
                        <Col key={sector.slug} xs={12} sm={6} lg={3} className="af-home-cats__col">
                            <Link
                                to={`/products?category=${sector.slug}`}
                                className="af-home-cats__link"
                            >
                                <article className="af-home-cats__card">
                                    <div className="af-home-cats__media">
                                        <img
                                            src={sector.image}
                                            alt={sector.title}
                                            loading="lazy"
                                            className="af-home-cats__img"
                                        />
                                        <div className="af-home-cats__media-overlay" aria-hidden="true" />
                                        <span className="af-home-cats__tag">{sector.tag}</span>
                                        <span className="af-home-cats__region-pill">{sector.region}</span>
                                    </div>

                                    <div className="af-home-cats__body">
                                        <h3 className="af-home-cats__title">{sector.title}</h3>
                                        <p className="af-home-cats__desc">{sector.description}</p>
                                    </div>

                                    <div className="af-home-cats__footer">
                                        <span className="af-home-cats__cta-text">Voir le catalogue</span>
                                        <span className="af-home-cats__cta-arrow" aria-hidden="true">→</span>
                                    </div>
                                </article>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}
