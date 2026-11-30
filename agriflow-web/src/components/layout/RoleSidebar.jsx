import { NavLink, Link } from "react-router-dom";
import Logo from "./Logo";

/**
 * RoleSidebar — Navigation latérale compacte et épurée (Lot 13)
 * Sans barre de défilement verticale indésirable, avec lien direct vers la page d'accueil.
 */
export default function RoleSidebar({
  brand = "AgriFlow",
  subtitle = "Plateforme agricole",
  roleLabel = "Espace utilisateur",
  items = [],
  footer,
  className = "",
  onNavigate,
}) {
  return (
    <aside
      className={`af-sidebar ${className}`.trim()}
      aria-label={`Navigation ${roleLabel}`}
    >
      {/* ── 1. En-tête Brand & Lien Direct Accueil ──────────────────── */}
      <div className="af-sidebar-header-group">
        <Link
          to="/"
          className="af-sidebar-brand text-decoration-none"
          aria-label="Retour à l'accueil AgriFlow"
        >
          <div className="af-sidebar-logo-link">
            <Logo height={38} to={false} />
          </div>

          <div className="af-sidebar-brand-content">
            <strong>{brand}</strong>
            <span>{subtitle}</span>
          </div>
        </Link>

        {/* Bouton direct vers le site public / Accueil */}
        <Link
          to="/"
          className="af-sidebar-home-direct-btn"
          title="Aller à la page d'accueil du site"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>Site public / Accueil</span>
        </Link>
      </div>

      {/* ── 2. Liste compacte de navigation (sans scroll) ─────────────── */}
      <nav className="af-sidebar-navigation" aria-label="Menu principal du tableau de bord">
        {items.map((item, index) => {
          if (item.type === "section") {
            return (
              <div key={`section-${index}`} className="af-sidebar-section">
                {item.label}
              </div>
            );
          }

          if (!item.to) {
            return null;
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end ?? false}
              onClick={onNavigate}
              className={({ isActive }) =>
                [
                  "af-sidebar-link",
                  isActive ? "is-active" : "",
                  item.disabled ? "is-disabled" : "",
                ]
                  .filter(Boolean)
                  .join(" ")
              }
              aria-disabled={item.disabled || undefined}
              tabIndex={item.disabled ? -1 : undefined}
            >
              {item.icon && (
                <span className="af-sidebar-link-icon">{item.icon}</span>
              )}

              <span className="af-sidebar-link-label">{item.label}</span>

              {item.badge !== undefined && (
                <span className="af-sidebar-link-badge">{item.badge}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* ── 3. Pied de sidebar sobre (sans carte promo encombrante) ─── */}
      {footer ? (
        <div className="af-sidebar-footer">{footer}</div>
      ) : (
        <div className="af-sidebar-footer-compact">
          <Link
            to="/products"
            className="af-sidebar-footer-link"
            title="Consulter le catalogue des récoltes"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>Catalogue récoltes</span>
          </Link>
        </div>
      )}
    </aside>
  );
}
