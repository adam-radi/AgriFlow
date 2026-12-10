import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/I18nContext";
import "./Footer.css";

const FOOTER_BANNER_IMG =
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=85";

/**
 * Footer — Pied de page éditorial moderne AgriFlow (Newsletter + Bannière + Grille + Wordmark)
 */
export default function Footer() {
    const { t } = useTranslation();
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };

    return (
        <footer className="af-footer">
            <Container className="af-footer__inner">
                {/* 1. Top Row : Titre + Newsletter */}
                <div className="af-footer__top">
                    <div className="af-footer__headline-wrap">
                        <h2 className="af-footer__headline">
                            Recevez nos récoltes
                            <br />
                            en direct des terroirs
                        </h2>
                    </div>

                    <div className="af-footer__newsletter">
                        <p className="af-footer__nl-desc">
                            {t("footer.tagline")}
                        </p>
                        <form className="af-footer__nl-form" onSubmit={handleSubscribe}>
                            <span className="af-footer__nl-icon" aria-hidden="true">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                                    <rect width="20" height="16" x="2" y="4" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                            </span>
                            <input
                                type="email"
                                className="af-footer__nl-input"
                                placeholder="Entrez votre email professionnel"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (subscribed) setSubscribed(false);
                                }}
                                aria-label="Adresse email"
                                required
                            />
                            <button type="submit" className="af-footer__nl-btn" aria-label="S'abonner">
                                →
                            </button>
                        </form>
                        {subscribed && (
                            <div className="af-footer__nl-success">
                                Merci ! Vous recevrez nos prochaines disponibilités.
                            </div>
                        )}
                    </div>
                </div>

                {/* 2. Wide Agricultural Banner */}
                <div className="af-footer__banner">
                    <img
                        src={FOOTER_BANNER_IMG}
                        alt="Exploitation agricole marocaine AgriFlow"
                        loading="lazy"
                    />
                </div>

                {/* 3. Multi-column Links */}
                <Row className="g-4 af-footer__cols">
                    <Col xs={6} sm={4} lg={2}>
                        <h6 className="af-footer__col-title">{t("footer.navigation")}</h6>
                        <ul className="af-footer__list">
                            <li><Link to="/">{t("nav.home")}</Link></li>
                            <li><Link to="/#about">{t("nav.about")}</Link></li>
                            <li><Link to="/#farmers">{t("nav.farmers")}</Link></li>
                            <li><Link to="/#buyers">{t("nav.buyers")}</Link></li>
                        </ul>
                    </Col>

                    <Col xs={6} sm={4} lg={2}>
                        <h6 className="af-footer__col-title">{t("nav.catalog")}</h6>
                        <ul className="af-footer__list">
                            <li><Link to="/products">{t("footer.catalogLink")}</Link></li>
                            <li><Link to="/products">Agrumes &amp; Vergers</Link></li>
                            <li><Link to="/products">Maraîchage &amp; Primeurs</Link></li>
                            <li><Link to="/products">Huiles &amp; Terroir</Link></li>
                        </ul>
                    </Col>

                    <Col xs={6} sm={4} lg={3}>
                        <h6 className="af-footer__col-title">Espaces</h6>
                        <ul className="af-footer__list">
                            <li><Link to="/register/farmer">{t("footer.joinFarmer")}</Link></li>
                            <li><Link to="/register/client">{t("footer.joinBuyer")}</Link></li>
                            <li><Link to="/login">{t("footer.loginLink")}</Link></li>
                            <li><Link to="/#contact">{t("nav.contact")}</Link></li>
                        </ul>
                    </Col>

                    <Col xs={6} sm={6} lg={3}>
                        <h6 className="af-footer__col-title">{t("footer.commitments")}</h6>
                        <ul className="af-footer__list af-footer__list--muted">
                            <li>{t("footer.c1")}</li>
                            <li>{t("footer.c2")}</li>
                            <li>{t("footer.c3")}</li>
                        </ul>
                    </Col>

                    <Col xs={12} sm={6} lg={2}>
                        <h6 className="af-footer__col-title">{t("footer.support")}</h6>
                        <ul className="af-footer__list af-footer__list--muted">
                            <li><a href="mailto:contact@agriflow.ma">contact@agriflow.ma</a></li>
                            <li>Agadir, Maroc</li>
                            <li>{t("footer.hours")}</li>
                        </ul>
                    </Col>
                </Row>

                {/* 4. Bottom Copyright Bar */}
                <div className="af-footer__bottom">
                    <span>&copy; {new Date().getFullYear()} {t("footer.rights")}</span>
                    <span>{t("footer.regionBadge")}</span>
                </div>
            </Container>

            {/* 5. Giant Watermark Brand Name */}
            <div className="af-footer__watermark" aria-hidden="true">
                AGRIFLOW
            </div>
        </footer>
    );
}
