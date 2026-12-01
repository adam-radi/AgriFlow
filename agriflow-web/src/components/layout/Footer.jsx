import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/I18nContext";
import Logo from "./Logo";

/**
 * Footer — Pied de page officiel AgriFlow (Lot 13)
 * Logo cliquable, navigation complète, engagements B2B et coordonnées directes.
 */
export default function Footer() {
    const { t } = useTranslation();
    return (
        <footer
            style={{
                backgroundColor: "#15372F",
                color: "#E8F2EC",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            }}
        >
            <Container className="py-5">
                <Row className="g-4">
                    <Col md={5} lg={4}>
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <Logo height={38} alt="AgriFlow Logo" to="/" style={{ filter: "brightness(0) invert(1)" }} />
                            <span
                                style={{
                                    fontSize: "1.25rem",
                                    fontWeight: 800,
                                    letterSpacing: "-0.02em",
                                    color: "#FFFFFF",
                                }}
                            >
                                Agri<span style={{ color: "#398565" }}>Flow</span>
                            </span>
                        </div>
                        <p
                            style={{
                                fontSize: "0.9rem",
                                color: "#B8CFC3",
                                lineHeight: 1.65,
                                maxWidth: 360,
                            }}
                        >
                            {t("footer.tagline")}
                        </p>
                        <div
                            className="d-inline-flex align-items-center px-3 py-1 rounded-pill"
                            style={{
                                backgroundColor: "rgba(255, 255, 255, 0.06)",
                                fontSize: "0.78rem",
                                color: "#A5C2B3",
                                border: "1px solid rgba(255, 255, 255, 0.1)",
                            }}
                        >
                            <span>{t("footer.regionBadge")}</span>
                        </div>
                    </Col>

                    <Col sm={6} md={3} lg={3}>
                        <h6
                            className="fw-bold mb-3"
                            style={{
                                fontSize: "0.85rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                color: "#FFFFFF",
                            }}
                        >
                            {t("footer.navigation")}
                        </h6>
                        <ul className="list-unstyled d-flex flex-column gap-2 mb-0" style={{ fontSize: "0.9rem" }}>
                            <li>
                                <Link to="/" style={{ color: "#C8DED4", textDecoration: "none" }}>
                                    {t("nav.home")}
                                </Link>
                            </li>
                            <li>
                                <Link to="/products" style={{ color: "#C8DED4", textDecoration: "none" }}>
                                    {t("footer.catalogLink")}
                                </Link>
                            </li>
                            <li>
                                <Link to="/register/farmer" style={{ color: "#C8DED4", textDecoration: "none" }}>
                                    {t("footer.joinFarmer")}
                                </Link>
                            </li>
                            <li>
                                <Link to="/register/client" style={{ color: "#C8DED4", textDecoration: "none" }}>
                                    {t("footer.joinBuyer")}
                                </Link>
                            </li>
                            <li>
                                <Link to="/login" style={{ color: "#C8DED4", textDecoration: "none" }}>
                                    {t("footer.loginLink")}
                                </Link>
                            </li>
                        </ul>
                    </Col>

                    <Col sm={6} md={4} lg={3}>
                        <h6
                            className="fw-bold mb-3"
                            style={{
                                fontSize: "0.85rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                color: "#FFFFFF",
                            }}
                        >
                            {t("footer.commitments")}
                        </h6>
                        <ul className="list-unstyled d-flex flex-column gap-2 mb-0" style={{ fontSize: "0.88rem", color: "#B8CFC3" }}>
                            <li className="d-flex align-items-start gap-2">
                                <span style={{ color: "#398565", fontWeight: 700 }}>—</span>
                                <span>{t("footer.c1")}</span>
                            </li>
                            <li className="d-flex align-items-start gap-2">
                                <span style={{ color: "#398565", fontWeight: 700 }}>—</span>
                                <span>{t("footer.c2")}</span>
                            </li>
                            <li className="d-flex align-items-start gap-2">
                                <span style={{ color: "#398565", fontWeight: 700 }}>—</span>
                                <span>{t("footer.c3")}</span>
                            </li>
                        </ul>
                    </Col>

                    <Col md={12} lg={2}>
                        <h6
                            className="fw-bold mb-3"
                            style={{
                                fontSize: "0.85rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                color: "#FFFFFF",
                            }}
                        >
                            {t("footer.support")}
                        </h6>
                        <div style={{ fontSize: "0.88rem", color: "#B8CFC3", lineHeight: 1.7 }}>
                            <div>contact@agriflow.ma</div>
                            <div className="mt-1">Agadir, Maroc</div>
                            <div className="mt-2" style={{ fontSize: "0.8rem", color: "#8DA89B" }}>
                                {t("footer.hours")}
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>

            <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)", fontSize: "0.82rem", color: "#8DA89B" }}>
                <Container className="py-3 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
                    <div>
                        &copy; {new Date().getFullYear()} {t("footer.rights")}
                    </div>
                    <div className="d-flex gap-3">
                        <Link to="/products" style={{ color: "#8DA89B", textDecoration: "none" }}>
                            {t("nav.catalog")}
                        </Link>
                        <span>·</span>
                        <Link to="/login" style={{ color: "#8DA89B", textDecoration: "none" }}>
                            {t("nav.login")}
                        </Link>
                    </div>
                </Container>
            </div>
        </footer>
    );
}
