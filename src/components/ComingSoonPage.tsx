import Link from "next/link";

export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <div className="app-shell">
      <main className="main row" style={{ gridColumn: "1 / -1" }}>
        <section className="glass hero">
          <div>
            <span className="badge">Lady.AI</span>
            <h2>{title}</h2>
            <p>This section is scaffolded and ready for implementation.</p>
          </div>
          <div className="controls">
            <Link className="btn-primary" href="/dashboard">
              Back to Dashboard
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
