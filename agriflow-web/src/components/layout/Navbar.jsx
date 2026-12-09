import { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectIsAuthenticated, selectUser } from "../../features/auth/authSelectors";
import { logoutUser } from "../../features/auth/authThunks";
import { useTranslation } from "../../i18n/I18nContext";
import LanguageSwitcher from "../common/LanguageSwitcher";
import Logo from "./Logo";
import "../../assets/navbar-responsive.css";

const MAIN_NAV_LINKS = [
    { to: "/", labelKey: "nav.home", end: true },
    { to: "/products", labelKey: "nav.catalog" },
    { to: "/#about", labelKey: "nav.about", isHash: true },
    { to: "/#farmers", labelKey: "nav.farmers", isHash: true },
    { to: "/#buyers", labelKey: "nav.buyers", isHash: true },
    { to: "/#contact", labelKey: "nav.contact", isHash: true },
];

function getRoleLinks(role, t) {
    switch (role) {
        case "Client":
            return [
                { to: "/client/orders", label: t("nav.orders") },
                { to: "/client/cart", label: t("nav.cart"), hasCartBadge: true },
            ];
        case "Admin":
            return [
                { to: "/admin", label: t("nav.admin") },
            ];
        case "Farmer":
            return [
                { to: "/farmer/products", label: t("nav.farmerSpace") },
            ];
        case "Livreur":
            return [
                { to: "/delivery/dashboard", label: t("nav.deliverySpace") },
            ];
        default:
            return [];
    }
}

/**
 * Navbar — Barre de navigation publique flottante (Lot 13)
 * Logo officiel cliquable vers l'accueil, menu responsive, liens hash fluides.
 */
export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);

    const { t } = useTranslation();
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const user = useSelector(selectUser);
    const cartCount = useSelector((state) => state.cart?.count ?? 0);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [activeHash, setActiveHash] = useState(location.hash || "");

    useEffect(() => {
        if (location.pathname !== "/") {
            setActiveHash("");
        } else {
            setActiveHash(location.hash || "");
        }
    }, [location.pathname, location.hash]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenus = () => {
        setMobileOpen(false);
        setAccountOpen(false);
    };

    const handleLogout = () => {
        dispatch(logoutUser());
        closeMenus();
        navigate("/");
    };

    const handleHashClick = (e, hash) => {
        e.preventDefault();
        const id = hash.replace("#", "");
        setActiveHash(hash);
        closeMenus();

        if (location.pathname === "/") {
            const elem = document.getElementById(id);
            if (elem) {
                elem.scrollIntoView({ behavior: "smooth" });
                window.history.replaceState(null, "", `/${hash}`);
            }
        } else {
            navigate(`/${hash}`);
        }
    };

    const handleHomeClick = () => {
        setActiveHash("");
        closeMenus();
        if (location.pathname === "/") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    // Clavier & redimensionnement : fermeture cohérente des menus ouverts
    useEffect(() => {
        if (!mobileOpen && !accountOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") closeMenus();
        };
        const handleResize = () => {
            if (window.innerWidth >= 992) closeMenus();
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleResize);
        };
    }, [mobileOpen, accountOpen]);

    const roleLinks = isAuthenticated ? getRoleLinks(user?.role, t) : [];

    const pillGlassStyle = {
        backgroundColor: scrolled
            ? "rgba(255, 255, 255, 0.96)"
            : "rgba(255, 255, 255, 0.88)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid rgba(226, 233, 227, 0.85)",
        borderRadius: "999px",
        boxShadow: scrolled
            ? "0 10px 30px rgba(21, 55, 47, 0.12)"
            : "0 6px 22px rgba(21, 55, 47, 0.06)",
        transition: "all 250ms cubic-bezier(0.16, 1, 0.3, 1)",
    };

    return (
        <header
            className="af-nav-header"
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1050,
                display: "flex",
                justifyContent: "center",
                padding: "16px 24px",
                pointerEvents: "none",
            }}
        >
            <div
                className="af-nav-bar"
                style={{
                    pointerEvents: "auto",
                    width: "100%",
                    maxWidth: "1240px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "14px",
                    position: "relative",
                }}
            >
                {/* ── 1. GAUCHE : Brand Logo Pill ─────────────────────────── */}
                <div
                    className="af-nav-brand"
                    style={{
                        ...pillGlassStyle,
                        padding: "8px 18px",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        flexShrink: 0,
                    }}
                >
                    <Logo height={40} alt="AgriFlow Logo" to="/" />
                    <span
                        className="d-none d-sm-inline fw-bold"
                        style={{
                            fontSize: "1.05rem",
                            letterSpacing: "-0.02em",
                            color: "#15372F",
                        }}
                    >
                        Agri<span style={{ color: "#398565" }}>Flow</span>
                    </span>
                </div>

                {/* ── 2. CENTRE : Navigation Links Pill (Desktop) ─────────── */}
                <nav
                    className="d-none d-lg-flex align-items-center"
                    style={{
                        ...pillGlassStyle,
                        padding: "5px 8px",
                        gap: "2px",
                        flexWrap: "nowrap",
                        minWidth: 0,
                    }}
                    aria-label="Navigation principale"
                >
                    {MAIN_NAV_LINKS.map((link) => {
                        if (link.isHash) {
                            const hash = link.to.replace("/", "");
                            const isHashActive = location.pathname === "/" && activeHash === hash;
                            return (
                                <a
                                    key={link.to}
                                    href={link.to}
                                    onClick={(e) => handleHashClick(e, hash)}
                                    className={`nav-pill-link ${isHashActive ? "active" : ""}`}
                                    style={{
                                        padding: "7px clamp(8px, 1vw, 14px)",
                                        borderRadius: "999px",
                                        fontSize: "clamp(0.76rem, 0.92vw, 0.88rem)",
                                        fontWeight: isHashActive ? 700 : 600,
                                        color: isHashActive ? "#FFFFFF" : "#2C3E35",
                                        backgroundColor: isHashActive ? "#15372F" : "transparent",
                                        textDecoration: "none",
                                        whiteSpace: "nowrap",
                                        flexShrink: 0,
                                        transition: "all 150ms ease",
                                    }}
                                >
                                    {t(link.labelKey)}
                                </a>
                            );
                        }

                        return (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.end}
                                onClick={link.to === "/" ? handleHomeClick : closeMenus}
                                className={({ isActive }) => {
                                    const active = link.to === "/" ? isActive && !activeHash : isActive;
                                    return `nav-pill-link ${active ? "active" : ""}`;
                                }}
                                style={({ isActive }) => {
                                    const active = link.to === "/" ? isActive && !activeHash : isActive;
                                    return {
                                        padding: "7px clamp(8px, 1vw, 14px)",
                                        borderRadius: "999px",
                                        fontSize: "clamp(0.76rem, 0.92vw, 0.88rem)",
                                        fontWeight: active ? 700 : 600,
                                        color: active ? "#FFFFFF" : "#2C3E35",
                                        backgroundColor: active ? "#15372F" : "transparent",
                                        textDecoration: "none",
                                        whiteSpace: "nowrap",
                                        flexShrink: 0,
                                        transition: "all 150ms ease",
                                    };
                                }}
                            >
                                {t(link.labelKey)}
                            </NavLink>
                        );
                    })}

                    {/* Liens spécifiques au rôle si connecté */}
                    {roleLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) =>
                                `nav-pill-link ${isActive ? "active" : ""}`
                            }
                            style={({ isActive }) => ({
                                padding: "7px clamp(8px, 1vw, 14px)",
                                borderRadius: "999px",
                                fontSize: "clamp(0.76rem, 0.92vw, 0.88rem)",
                                fontWeight: isActive ? 700 : 600,
                                color: isActive ? "#FFFFFF" : "#194638",
                                backgroundColor: isActive ? "#194638" : "rgba(25, 70, 56, 0.08)",
                                textDecoration: "none",
                                whiteSpace: "nowrap",
                                flexShrink: 0,
                                transition: "all 150ms ease",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                            })}
                        >
                            <span>{link.label}</span>
                            {link.hasCartBadge && cartCount > 0 && (
                                <span
                                    className="badge rounded-pill bg-success text-white"
                                    style={{ fontSize: "0.7rem", padding: "2px 6px" }}
                                >
                                    {cartCount}
                                </span>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* ── 3. DROITE : Actions, Langue & Profil Pill ─────────────── */}
                <div
                    className="af-nav-actions"
                    style={{
                        ...pillGlassStyle,
                        padding: "6px 10px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                    }}
                >
                    <div className="d-none d-md-flex align-items-center">
                        <LanguageSwitcher compact />
                    </div>
                    {isAuthenticated ? (
                        <div style={{ position: "relative" }}>
                            <button
                                type="button"
                                onClick={() => setAccountOpen(!accountOpen)}
                                className="d-flex align-items-center gap-2 border-0 bg-transparent rounded-pill px-3 py-1"
                                style={{
                                    cursor: "pointer",
                                    color: "#15372F",
                                    fontWeight: 600,
                                    fontSize: "0.88rem",
                                }}
                            >
                                <div
                                    className="rounded-circle d-flex align-items-center justify-content-center text-white"
                                    style={{
                                        width: "28px",
                                        height: "28px",
                                        backgroundColor: "#398565",
                                        fontSize: "0.78rem",
                                        fontWeight: 700,
                                    }}
                                >
                                    {(user?.name || "U").charAt(0).toUpperCase()}
                                </div>
                                <span className="d-none d-md-inline" style={{ maxWidth: "120px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                    {user?.name || "Mon Compte"}
                                </span>
                                <span style={{ fontSize: "0.7rem" }}>▼</span>
                            </button>

                            {accountOpen && (
                                <div
                                    style={{
                                        position: "absolute",
                                        top: "calc(100% + 12px)",
                                        right: 0,
                                        width: "220px",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "16px",
                                        boxShadow: "0 12px 36px rgba(21, 55, 47, 0.15)",
                                        border: "1px solid #E2EDE6",
                                        padding: "8px",
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "4px",
                                        zIndex: 1060,
                                    }}
                                >
                                    <div className="px-3 py-2 border-bottom mb-1">
                                        <div className="small text-muted">Connecté en tant que</div>
                                        <div className="fw-bold text-dark text-truncate" style={{ fontSize: "0.9rem" }}>
                                            {user?.name || user?.email}
                                        </div>
                                        <span className="badge bg-light text-dark border mt-1" style={{ fontSize: "0.7rem" }}>
                                            {user?.role || "Utilisateur"}
                                        </span>
                                    </div>

                                    {user?.role === "Client" && (
                                        <Link
                                            to="/client/dashboard"
                                            onClick={closeMenus}
                                            className="dropdown-item px-3 py-2 rounded text-dark text-decoration-none small"
                                        >
                                            Tableau de bord
                                        </Link>
                                    )}

                                    {user?.role === "Farmer" && (
                                        <Link
                                            to="/farmer/products"
                                            onClick={closeMenus}
                                            className="dropdown-item px-3 py-2 rounded text-dark text-decoration-none small"
                                        >
                                            Gestion des récoltes
                                        </Link>
                                    )}

                                    {user?.role === "Admin" && (
                                        <Link
                                            to="/admin"
                                            onClick={closeMenus}
                                            className="dropdown-item px-3 py-2 rounded text-dark text-decoration-none small"
                                        >
                                            Espace Administration
                                        </Link>
                                    )}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="btn btn-sm btn-outline-danger w-100 rounded-pill mt-1"
                                        style={{ fontSize: "0.82rem" }}
                                    >
                                        Se déconnecter
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="d-flex align-items-center gap-2 af-nav-auth-bar" style={{ flexShrink: 0 }}>
                                <Link
                                    to="/login"
                                    className="text-decoration-none px-2 px-xl-3 py-2 rounded-pill fw-semibold af-nav-login"
                                style={{
                                    fontSize: "clamp(0.76rem, 0.9vw, 0.85rem)",
                                    color: "#15372F",
                                    whiteSpace: "nowrap",
                                    transition: "background 150ms ease",
                                }}
                            >
                                {t("nav.login")}
                            </Link>

                                <Link
                                    to="/register/client"
                                    className="text-decoration-none px-3 px-xl-4 py-2 rounded-pill fw-bold af-nav-register"
                                style={{
                                    fontSize: "clamp(0.76rem, 0.9vw, 0.85rem)",
                                    backgroundColor: "#15372F",
                                    color: "#FFFFFF",
                                    whiteSpace: "nowrap",
                                    boxShadow: "0 4px 14px rgba(21, 55, 47, 0.2)",
                                    transition: "all 150ms ease",
                                }}
                            >
                                {t("nav.register")} →
                            </Link>
                        </div>
                    )}

                    {/* Burger Button (Mobile / Tablette) */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className={`d-lg-none btn btn-sm rounded-circle d-flex align-items-center justify-content-center p-0 border-0 af-nav-burger`}
                        style={{
                            width: "38px",
                            height: "38px",
                            backgroundColor: mobileOpen ? "#15372F" : "rgba(21, 55, 47, 0.08)",
                            color: mobileOpen ? "#FFFFFF" : "#15372F",
                        }}
                        aria-label="Basculer le menu mobile"
                    >
                        {mobileOpen ? (
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        ) : (
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* ── 4. Mobile Menu Drawer ─────────────────────────────────── */}
                {mobileOpen && (
                    <div
                        className="af-nav-drawer"
                        style={{
                            position: "absolute",
                            top: "calc(100% + 10px)",
                            left: 0,
                            right: 0,
                            backgroundColor: "rgba(255, 255, 255, 0.98)",
                            backdropFilter: "blur(20px)",
                            WebkitBackdropFilter: "blur(20px)",
                            borderRadius: "24px",
                            border: "1px solid rgba(226, 233, 227, 0.9)",
                            boxShadow: "0 16px 40px rgba(21, 55, 47, 0.16)",
                            padding: "20px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "12px",
                            zIndex: 1040,
                        }}
                    >
                        <div className="d-flex flex-column gap-1 border-bottom pb-3">
                            {MAIN_NAV_LINKS.map((link) => {
                                if (link.isHash) {
                                    return (
                                        <a
                                            key={link.to}
                                            href={link.to}
                                            onClick={(e) => handleHashClick(e, link.to.replace("/", ""))}
                                            className="text-decoration-none py-2 px-3 rounded fw-semibold text-dark af-nav-link"
                                            style={{ fontSize: "0.95rem" }}
                                        >
                                            {t(link.labelKey)}
                                        </a>
                                    );
                                }
                                return (
                                    <NavLink
                                        key={link.to}
                                        to={link.to}
                                        end={link.end}
                                        onClick={closeMenus}
                                        className="text-decoration-none py-2 px-3 rounded fw-semibold text-dark af-nav-link"
                                        style={({ isActive }) => ({
                                            fontSize: "0.95rem",
                                            fontWeight: isActive ? 700 : 500,
                                            color: isActive ? "#15372F" : "#1D2924",
                                            backgroundColor: isActive ? "#E8F2EC" : "transparent",
                                        })}
                                    >
                                        {t(link.labelKey)}
                                    </NavLink>
                                );
                            })}

                            {roleLinks.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    onClick={closeMenus}
                                    className="text-decoration-none py-2 px-3 rounded fw-semibold text-dark d-flex align-items-center justify-content-between af-nav-link"
                                    style={({ isActive }) => ({
                                        fontSize: "0.95rem",
                                        color: isActive ? "#15372F" : "#1D2924",
                                        backgroundColor: isActive ? "#E8F2EC" : "transparent",
                                    })}
                                >
                                    <span>{link.label}</span>
                                    {link.hasCartBadge && cartCount > 0 && (
                                        <span className="badge bg-success">{cartCount}</span>
                                    )}
                                </NavLink>
                            ))}
                        </div>

                        {!isAuthenticated && (
                            <div className="d-flex flex-column gap-2 pt-1">
                                <Link
                                    to="/login"
                                    onClick={closeMenus}
                                    className="btn btn-outline-dark rounded-pill py-2 text-center fw-semibold af-nav-auth-btn"
                                >
                                    {t("nav.login")}
                                </Link>
                                <Link
                                    to="/register/client"
                                    onClick={closeMenus}
                                    className="btn rounded-pill py-2 text-center text-white fw-bold af-nav-auth-btn"
                                    style={{ backgroundColor: "#15372F" }}
                                >
                                    {t("nav.registerFull")} →
                                </Link>
                            </div>
                        )}

                        <div className="d-flex d-md-none justify-content-center pt-2 border-top af-nav-drawer-lang">
                            <LanguageSwitcher />
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
