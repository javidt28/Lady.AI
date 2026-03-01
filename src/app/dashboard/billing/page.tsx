"use client";

import DashboardShell from "@/components/DashboardShell";
import PageHeader from "@/components/PageHeader";

async function startCheckout() {
  const res = await fetch("/api/billing/checkout", { method: "POST" });
  const data = await res.json();
  if (data.url) window.location.href = data.url;
  else alert(data.error ?? "Checkout unavailable right now");
}

export default function Page() {
  return (
    <DashboardShell>
      <PageHeader title="Billing" subtitle="Choose a plan and manage subscription." />
      <section className="cols-2">
        <article className="glass panel">
          <h3>Starter</h3>
          <p className="muted">For individual job seekers</p>
          <p><strong>$19/mo</strong></p>
          <button className="btn-primary" onClick={startCheckout}>Start Starter</button>
        </article>
        <article className="glass panel">
          <h3>Pro</h3>
          <p className="muted">For coaches and small teams</p>
          <p><strong>$79/mo</strong></p>
          <button className="btn-primary" onClick={startCheckout}>Start Pro</button>
        </article>
      </section>
    </DashboardShell>
  );
}
