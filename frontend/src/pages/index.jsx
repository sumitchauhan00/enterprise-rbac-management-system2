import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import AccessMatrix from "../components/admin/AccessMatrix";
import AdminResourcePage from "../components/admin/AdminResourcePage";
import ProfilePage from "../components/admin/ProfilePage";
import UserManagementPage from "../components/admin/UserManagementPage";
import AdminLayout from "../components/layout/AdminLayout";
import { apiRequest, getSession, subscribeToSession } from "../services/api";

const statisticSources = [
  { key: "users", label: "Managed users", endpoint: "/users?page=1&limit=1", icon: "◎", color: "lavender" },
  { key: "roles", label: "Roles", endpoint: "/v1/roles", icon: "◈", color: "mint" },
  { key: "permissions", label: "Permissions", endpoint: "/v1/permissions", icon: "◇", color: "peach" },
  { key: "products", label: "Products", endpoint: "/products", icon: "□", color: "blue" },
  { key: "categories", label: "Categories", endpoint: "/v1/categories", icon: "▤", color: "yellow" },
];

const homeFeatures = [
  { title: "Users", description: "Manage accounts, status, and role assignments.", icon: "◎", style: "lavender" },
  { title: "Roles", description: "Create roles and define hierarchy priorities.", icon: "◈", style: "mint" },
  { title: "Access matrix", description: "Grant or revoke permissions by role.", icon: "▦", style: "blue" },
  { title: "Permissions", description: "Organize allowed actions by module.", icon: "◇", style: "peach" },
  { title: "Categories", description: "Build parent and child product categories.", icon: "▤", style: "yellow" },
  { title: "Products", description: "Manage catalogue details, images, and stock.", icon: "□", style: "lavender" },
  { title: "Profile", description: "Update your account and profile picture.", icon: "○", style: "mint" },
];

function getCount(key, data) {
  if (key === "users") return data?.pagination?.total ?? data?.users?.length ?? 0;
  return Array.isArray(data) ? data.length : null;
}

function PublicHome() {
  return (
    <main className="public-home">
      <header className="public-nav">
        <Link href="/" className="brand-lockup public-brand">
          <span className="brand-mark">E</span>
          <span><strong>Enterprise</strong><small>ACCESS CONTROL</small></span>
        </Link>
        <nav className="public-nav-links" aria-label="Home navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="public-nav-actions">
          <Link className="public-signin" href="/login">Sign in</Link>
          <Link className="button button-primary public-register" href="/register">Create account <span aria-hidden="true">→</span></Link>
        </div>
      </header>

      <section className="public-hero">
        <div className="public-hero-copy">
          <span className="public-kicker"><i /> IDENTITY, ACCESS, AND OPERATIONS</span>
          <h1>One workspace.<br /><em>Clear control.</em></h1>
          <p>Manage people, roles, permissions, and your product catalogue from one secure, easy-to-use workspace.</p>
          <div className="public-hero-actions">
            <Link href="/register" className="button button-primary public-cta">Get started <span aria-hidden="true">→</span></Link>
            <Link href="/login" className="public-secondary-link">Sign in to your workspace <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="public-trust">
            <span className="trust-check">✓</span>
            <span>Role-based access built for growing teams</span>
          </div>
        </div>

        <div className="public-hero-art" aria-label="Workspace access overview">
          <div className="preview-window">
            <div className="preview-top">
              <span className="preview-dots"><i /><i /><i /></span>
              <span>WORKSPACE OVERVIEW</span>
              <span className="preview-online"><i /> ONLINE</span>
            </div>
            <div className="preview-body">
              <div className="preview-greeting">
                <span>MONDAY, WORKSPACE ADMIN</span>
                <strong>Access at a glance.</strong>
              </div>
              <div className="preview-stats">
                <div><span className="preview-stat-icon icon-users">◎</span><small>TEAM MEMBERS</small><strong>Users</strong></div>
                <div><span className="preview-stat-icon icon-roles">◈</span><small>DEFINED ACCESS</small><strong>Roles</strong></div>
                <div><span className="preview-stat-icon icon-permissions">◇</span><small>CONTROLLED ACTIONS</small><strong>Permissions</strong></div>
              </div>
              <div className="preview-access">
                <div className="preview-access-title"><span>ROLE ACCESS</span><span>VIEW MATRIX ↗</span></div>
                <div className="preview-access-row"><i className="role-dot role-dot-purple" /><span>Administrator</span><b>Full control</b></div>
                <div className="preview-access-row"><i className="role-dot role-dot-green" /><span>Manager</span><b>Team access</b></div>
                <div className="preview-access-row"><i className="role-dot role-dot-blue" /><span>Member</span><b>Limited access</b></div>
              </div>
            </div>
          </div>
          <span className="hero-float hero-float-check">✓ <span>Access protected</span></span>
          <span className="hero-float hero-float-shield">◇</span>
        </div>
      </section>

      <section className="public-capabilities" id="capabilities">
        <div className="public-section-heading">
          <div>
            <span className="eyebrow">YOUR CONTROL CENTER</span>
            <h2>Everything your team needs to stay organized.</h2>
          </div>
          <p>One place to administer your identity and business resources, with each action protected by role-based authorization.</p>
        </div>
        <div className="public-feature-grid">
          {homeFeatures.map((feature) => (
            <article className="public-feature-card" key={feature.title}>
              <span className={`public-feature-icon feature-${feature.style}`}>{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <Link href="/login" aria-label={`Sign in to manage ${feature.title.toLowerCase()}`}>
                Open workspace <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="public-workflow" id="how-it-works">
        <div className="workflow-intro">
          <span className="eyebrow">SIMPLE BY DESIGN</span>
          <h2>Set up access with confidence.</h2>
          <p>Build your structure, assign the right access, and manage it all as your team changes.</p>
          <Link href="/register" className="workflow-link">Create your account <span aria-hidden="true">→</span></Link>
        </div>
        <div className="workflow-steps">
          <article><span>01</span><div><h3>Bring your team in</h3><p>Create and manage user accounts from the user workspace.</p></div></article>
          <article><span>02</span><div><h3>Define roles and rules</h3><p>Set role priorities and map permissions using the access matrix.</p></div></article>
          <article><span>03</span><div><h3>Manage business resources</h3><p>Organize product categories and catalogue details in one place.</p></div></article>
        </div>
      </section>

      <footer className="public-footer">
        <Link href="/" className="brand-lockup public-brand">
          <span className="brand-mark">E</span>
          <span><strong>Enterprise</strong><small>ACCESS CONTROL</small></span>
        </Link>
        <span>Secure access. Clear operations.</span>
        <div><Link href="/login">Sign in</Link><Link href="/register">Create account</Link></div>
      </footer>
    </main>
  );
}

function OverviewDashboard({ stats, statErrors, loading }) {
  return (
    <section className="content-stack dashboard-content">
      <div className="welcome-banner">
        <div className="welcome-copy">
          <div className="eyebrow eyebrow-light">CONTROL CENTER</div>
          <h1>Good to see you.</h1>
          <p>Your identity, roles, and resources are all in one place.</p>
          <span className="button button-light">Choose a workspace section from the navigation <span aria-hidden="true">→</span></span>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">E</div>
          <span className="orbit-node node-one">✓</span>
          <span className="orbit-node node-two">◇</span>
          <span className="orbit-node node-three">◎</span>
        </div>
      </div>

      <div className="section-heading dashboard-heading">
        <div>
          <div className="eyebrow">OVERVIEW</div>
          <h2>Workspace summary</h2>
        </div>
        <span className="live-indicator"><i /> Live data</span>
      </div>

      {statErrors.length > 0 && (
        <div className="alert alert-warning" role="status">
          Some summary data could not be loaded: {statErrors.join(" · ")}
        </div>
      )}

      <div className="stats-grid">
        {statisticSources.map((source) => (
          <div className="stat-card" key={source.key}>
            <span className={`stat-icon stat-${source.color}`}>{source.icon}</span>
            <span className="stat-label">{source.label}</span>
            <strong className="stat-value">
              {loading ? <span className="stat-skeleton" /> : stats[source.key] ?? "—"}
            </strong>
            <span className="stat-link">Select {source.label.toLowerCase()} in navigation <span aria-hidden="true">↗</span></span>
          </div>
        ))}
      </div>

      <section className="panel quick-panel">
        <div className="panel-heading">
          <div>
            <h2>Workspace modules</h2>
            <p>All features are available from the navigation.</p>
          </div>
        </div>
        <div className="quick-links">
          <div className="quick-link"><span className="quick-link-icon quick-lavender">◎</span><span><strong>User management</strong><small>Create users, change roles, and manage account status.</small></span></div>
          <div className="quick-link"><span className="quick-link-icon quick-mint">▦</span><span><strong>Access control</strong><small>Define roles and grant permissions to each role.</small></span></div>
          <div className="quick-link"><span className="quick-link-icon quick-peach">□</span><span><strong>Catalogue management</strong><small>Maintain categories, products, images, and inventory.</small></span></div>
          <div className="quick-link"><span className="quick-link-icon quick-blue">○</span><span><strong>Account profile</strong><small>Update your details and profile picture.</small></span></div>
        </div>
      </section>
    </section>
  );
}

export default function Home() {
  const session = useSyncExternalStore(subscribeToSession, getSession, () => null);
  const [activeSection, setActiveSection] = useState("overview");
  const [stats, setStats] = useState({});
  const [statErrors, setStatErrors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.token || activeSection !== "overview") return;
    let active = true;
    Promise.all(
      statisticSources.map(async (source) => {
        try {
          const result = await apiRequest(source.endpoint);
          return { key: source.key, value: getCount(source.key, result?.data) };
        } catch (error) {
          return { key: source.key, error: error.message || "Request failed" };
        }
      })
    ).then((results) => {
      if (!active) return;
      const nextStats = {};
      const errors = [];
      results.forEach((result) => {
        if (result.error) errors.push(`${result.key}: ${result.error}`);
        else nextStats[result.key] = result.value;
      });
      setStats(nextStats);
      setStatErrors(errors);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [activeSection, session?.token]);

  if (!session?.token) return <PublicHome />;

  let sectionContent;
  if (activeSection === "overview") {
    sectionContent = <OverviewDashboard stats={stats} statErrors={statErrors} loading={loading} />;
  } else if (activeSection === "users") {
    sectionContent = <UserManagementPage />;
  } else if (activeSection === "access") {
    sectionContent = <AccessMatrix />;
  } else if (activeSection === "profile") {
    sectionContent = <ProfilePage />;
  } else if (["roles", "permissions", "categories", "products"].includes(activeSection)) {
    sectionContent = <AdminResourcePage section={activeSection} />;
  }

  return (
    <AdminLayout active={activeSection} onNavigate={setActiveSection}>
      {sectionContent}
    </AdminLayout>
  );
}
