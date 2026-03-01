import Link from "next/link";
import { clerkEnabled } from "@/lib/auth-config";

const features = [
  {
    title: "Pipeline CRM",
    desc: "Track leads, applications, interviews, and outcomes in one clean workflow.",
  },
  {
    title: "Resume + Cover Letter Assets",
    desc: "Manage tailored variants by role and company with reusable content blocks.",
  },
  {
    title: "Multi-tenant by Design",
    desc: "Built for individual users, coaches, and teams with workspace isolation.",
  },
  {
    title: "Billing-ready",
    desc: "Stripe-based plans and upgrade paths built into the product architecture.",
  },
];

const steps = [
  ["1", "Import your profile", "Bring your core profile and preferences into Lady.AI."],
  ["2", "Build your pipeline", "Add leads and applications, then track stage movement."],
  ["3", "Tailor assets", "Create resume variants and cover letters per opportunity."],
  ["4", "Scale outcomes", "Use analytics and team workflows to improve conversion."],
];

const plans = [
  { name: "Starter", price: "$19", who: "Solo job seekers", items: ["Leads + Applications", "Resume/Cover assets", "Basic analytics"] },
  { name: "Pro", price: "$79", who: "Coaches & small teams", items: ["Everything in Starter", "Team workspaces", "Advanced analytics"] },
  { name: "Scale", price: "Custom", who: "Agencies / recruiting teams", items: ["SSO + controls", "Priority support", "Custom workflows"] },
];

export default function Home() {
  return (
    <div className="shell" style={{ display: "grid", gap: 16 }}>
      <section className="glass" style={{ padding: 28 }}>
        <span className="badge">Lady.AI • Career Operating System</span>
        <h1 style={{ fontSize: 52, margin: "14px 0 8px", lineHeight: 1.05, maxWidth: 900 }}>
          The modern career platform for people who treat job search like growth.
        </h1>
        <p style={{ color: "var(--muted)", maxWidth: 820, fontSize: 18 }}>
          Organize your opportunities, tailor your assets, and move faster from application to offer.
          Built as a true SaaS for individuals, coaches, and teams.
        </p>

        <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
          {clerkEnabled ? (
            <>
              <Link href="/sign-up" className="btn-primary">Start free trial</Link>
              <Link href="/sign-in" className="btn-ghost">Sign in</Link>
            </>
          ) : (
            <Link href="/dashboard" className="btn-primary">Open product demo</Link>
          )}
          <Link href="/dashboard" className="btn-ghost">View dashboard</Link>
        </div>
      </section>

      <section className="kpi-grid">
        {features.map((f) => (
          <article key={f.title} className="glass panel">
            <h3>{f.title}</h3>
            <p className="muted" style={{ margin: 0 }}>{f.desc}</p>
          </article>
        ))}
      </section>

      <section className="glass panel">
        <h3 style={{ marginTop: 0 }}>How it works</h3>
        <div className="kpi-grid">
          {steps.map(([n, t, d]) => (
            <article key={String(t)} className="glass panel" style={{ background: "rgba(255,255,255,.01)" }}>
              <span className="status-pill">Step {n}</span>
              <h3 style={{ marginBottom: 6 }}>{t}</h3>
              <p className="muted" style={{ margin: 0 }}>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="glass panel">
        <h3 style={{ marginTop: 0 }}>Pricing</h3>
        <div className="kpi-grid">
          {plans.map((p) => (
            <article key={p.name} className="glass panel" style={{ background: "rgba(255,255,255,.01)" }}>
              <h3 style={{ marginBottom: 4 }}>{p.name}</h3>
              <p className="muted" style={{ marginTop: 0 }}>{p.who}</p>
              <p style={{ fontSize: 32, margin: "10px 0" }}>{p.price}<span className="muted" style={{ fontSize: 14 }}>{p.price === "Custom" ? "" : "/mo"}</span></p>
              <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
                {p.items.map((i) => <li key={i} className="muted">{i}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="glass hero">
        <div>
          <span className="badge">Ready to launch?</span>
          <h2 style={{ marginBottom: 6 }}>Start building Lady.AI with your own workflow today.</h2>
          <p className="muted">You now have a scalable foundation with CRUD modules, auth scaffolding, billing route, and modern UI.</p>
        </div>
        <div className="controls">
          <Link href="/dashboard" className="btn-primary">Go to Dashboard</Link>
        </div>
      </section>
    </div>
  );
}
