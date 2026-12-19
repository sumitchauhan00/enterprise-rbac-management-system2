import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { clearSession, getSession, subscribeToSession } from "../../services/api";

const navigation = [
  { href: "/", label: "Overview", icon: "⌂" },
  { href: "/admin/users", label: "Users", icon: "◎" },
  { href: "/admin/roles", label: "Roles", icon: "◈" },
  { href: "/admin/access", label: "Access matrix", icon: "▦" },
  { href: "/admin/permissions", label: "Permissions", icon: "◇" },
  { href: "/admin/categories", label: "Categories", icon: "▤" },
  { href: "/admin/products", label: "Products", icon: "□" },
  { href: "/admin/profile", label: "My profile", icon: "○" },
];

export default function AdminLayout({ active, children, onNavigate }) {
  const router = useRouter();
  const session = useSyncExternalStore(subscribeToSession, getSession, () => null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (router.isReady && !session?.token) {
      router.replace("/login");
    }
  }, [router, session?.token]);

  const signOut = () => {
    clearSession();
    router.replace("/login");
  };

  if (!router.isReady || !session?.token) {
    return (
      <main className="app-loading">
        <span className="loading-mark" />
        <p>Loading workspace</p>
      </main>
    );
  }

  const name =
    [session?.user?.firstName, session?.user?.lastName]
      .filter(Boolean)
      .join(" ") ||
    session?.user?.username ||
    "Workspace user";
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <Link href="/" className="brand-lockup" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">E</span>
          <span>
            <strong>Enterprise</strong>
            <small>ACCESS CONTROL</small>
          </span>
        </Link>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const section = item.href === "/" ? "overview" : item.href.split("/").pop();
            const isActive = active === section;
            const content = (
              <>
                <span className="nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.label === "Access matrix" && (
                  <span className="nav-tag">RBAC</span>
                )}
              </>
            );

            if (onNavigate) {
              return (
                <button
                  key={item.href}
                  type="button"
                  className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    onNavigate(section);
                    setMenuOpen(false);
                  }}
                >
                  {content}
                </button>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {content}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="security-note">
            <span className="security-dot" />
            <div>
              <strong>Access protected</strong>
              <small>Role-based workspace</small>
            </div>
          </div>
          <button className="nav-link signout-link" onClick={signOut}>
            <span className="nav-icon" aria-hidden="true">↗</span>
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="sidebar-scrim"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="workspace">
        <header className="topbar">
          <button
            className="mobile-menu-button"
            aria-label="Open navigation"
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>
              {navigation.find((item) => item.href.endsWith(`/${active}`))?.label ||
                (active === "overview" ? "Overview" : "Workspace")}
            </strong>
          </div>
          <div className="topbar-user">
            <div className="topbar-user-copy">
              <strong>{name}</strong>
              <span>{session?.user?.roleCode || "Administrator"}</span>
            </div>
            <span className="avatar">{initials}</span>
          </div>
        </header>
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
