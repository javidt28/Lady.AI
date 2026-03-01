"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Application, ApplicationStatus, Lead, LeadStatus, Priority } from "@/lib/types";
import { applicationStatuses, leadStatuses, priorities } from "@/lib/constants";
import { clerkEnabled } from "@/lib/auth-config";
import DashboardShell from "@/components/DashboardShell";
import PageHeader from "@/components/PageHeader";

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const [leadForm, setLeadForm] = useState({
    company: "",
    role: "",
    priority: "MEDIUM" as Priority,
    fitScore: "",
    status: "NEW" as LeadStatus,
    url: "",
  });

  const [appForm, setAppForm] = useState({
    company: "",
    role: "",
    status: "APPLIED" as ApplicationStatus,
    notes: "",
  });

  async function loadData() {
    setLoading(true);
    const [l, a] = await Promise.all([
      fetch("/api/leads", { cache: "no-store" }).then((r) => r.json()),
      fetch("/api/applications", { cache: "no-store" }).then((r) => r.json()),
    ]);
    setLeads(l.items ?? []);
    setApplications(a.items ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  const visibleLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter((l) => `${l.company} ${l.role} ${l.status}`.toLowerCase().includes(q));
  }, [leads, query]);

  const visibleApplications = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return applications;
    return applications.filter((a) => `${a.company} ${a.role} ${a.status}`.toLowerCase().includes(q));
  }, [applications, query]);

  const kpis = useMemo(() => {
    return [
      ["Leads", leads.length],
      ["Applied", applications.filter((a) => a.status === "APPLIED").length],
      ["Screen", applications.filter((a) => a.status === "SCREEN").length],
      ["Interview", applications.filter((a) => a.status === "INTERVIEW").length],
      ["Offer", applications.filter((a) => a.status === "OFFER").length],
    ] as const;
  }, [leads, applications]);

  async function addLead(e: FormEvent) {
    e.preventDefault();
    await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...leadForm, fitScore: leadForm.fitScore ? Number(leadForm.fitScore) : undefined }),
    });
    setLeadForm({ company: "", role: "", priority: "MEDIUM", fitScore: "", status: "NEW", url: "" });
    await loadData();
  }

  async function addApplication(e: FormEvent) {
    e.preventDefault();
    await fetch("/api/applications", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(appForm),
    });
    setAppForm({ company: "", role: "", status: "APPLIED", notes: "" });
    await loadData();
  }

  async function updateLeadStatus(id: string, status: LeadStatus) {
    await fetch(`/api/leads/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) });
    await loadData();
  }

  async function updateApplicationStatus(id: string, status: ApplicationStatus) {
    await fetch(`/api/applications/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) });
    await loadData();
  }

  async function deleteLead(id: string) {
    await fetch(`/api/leads/${id}`, { method: "DELETE" });
    await loadData();
  }

  async function deleteApplication(id: string) {
    await fetch(`/api/applications/${id}`, { method: "DELETE" });
    await loadData();
  }

  return (
    <DashboardShell>
      <PageHeader
        title="Career Pipeline Command Center"
        subtitle={loading ? "Syncing your workspace..." : "Live data, fast workflows, and clean executive visibility."}
        right={
          <>
            <input placeholder="Search company, role, status..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button className="btn-ghost" onClick={loadData}>Refresh</button>
            {clerkEnabled ? <span className="status-pill">Auth enabled</span> : <span className="status-pill">Dev mode</span>}
          </>
        }
      />

        <section className="kpi-grid">
          {kpis.map(([label, value]) => (
            <article className="glass kpi" key={String(label)}>
              <div className="label">{label}</div>
              <div className="value">{value}</div>
            </article>
          ))}
        </section>

        <section className="cols-2">
          <article className="glass panel">
            <h3>Add lead</h3>
            <form onSubmit={addLead} className="row">
              <input required placeholder="Company" value={leadForm.company} onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })} />
              <input required placeholder="Role" value={leadForm.role} onChange={(e) => setLeadForm({ ...leadForm, role: e.target.value })} />
              <div className="cols-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <select value={leadForm.priority} onChange={(e) => setLeadForm({ ...leadForm, priority: e.target.value as Priority })}>{priorities.map((p) => <option key={p}>{p}</option>)}</select>
                <select value={leadForm.status} onChange={(e) => setLeadForm({ ...leadForm, status: e.target.value as LeadStatus })}>{leadStatuses.map((s) => <option key={s}>{s}</option>)}</select>
              </div>
              <input placeholder="Fit score (0-100)" value={leadForm.fitScore} onChange={(e) => setLeadForm({ ...leadForm, fitScore: e.target.value })} />
              <input placeholder="Job URL" value={leadForm.url} onChange={(e) => setLeadForm({ ...leadForm, url: e.target.value })} />
              <button className="btn-primary" type="submit">Create Lead</button>
            </form>
          </article>

          <article className="glass panel">
            <h3>Add application</h3>
            <form onSubmit={addApplication} className="row">
              <input required placeholder="Company" value={appForm.company} onChange={(e) => setAppForm({ ...appForm, company: e.target.value })} />
              <input required placeholder="Role" value={appForm.role} onChange={(e) => setAppForm({ ...appForm, role: e.target.value })} />
              <select value={appForm.status} onChange={(e) => setAppForm({ ...appForm, status: e.target.value as ApplicationStatus })}>
                {applicationStatuses.map((s) => <option key={s}>{s}</option>)}
              </select>
              <input placeholder="Notes" value={appForm.notes} onChange={(e) => setAppForm({ ...appForm, notes: e.target.value })} />
              <button className="btn-primary" type="submit">Create Application</button>
            </form>
          </article>
        </section>

        <section className="glass panel">
          <h3>Leads <span className="muted">({visibleLeads.length})</span></h3>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Company</th><th>Role</th><th>Priority</th><th>Fit</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {visibleLeads.map((l) => (
                  <tr key={l.id}>
                    <td>{l.company}</td>
                    <td>{l.role}</td>
                    <td><span className="status-pill">{l.priority}</span></td>
                    <td>{l.fitScore ?? "-"}</td>
                    <td>
                      <select value={l.status} onChange={(e) => updateLeadStatus(l.id, e.target.value as LeadStatus)}>
                        {leadStatuses.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td><button className="btn-danger" onClick={() => deleteLead(l.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="glass panel">
          <h3>Applications <span className="muted">({visibleApplications.length})</span></h3>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Company</th><th>Role</th><th>Status</th><th>Notes</th><th>Action</th></tr></thead>
              <tbody>
                {visibleApplications.map((a) => (
                  <tr key={a.id}>
                    <td>{a.company}</td>
                    <td>{a.role}</td>
                    <td>
                      <select value={a.status} onChange={(e) => updateApplicationStatus(a.id, e.target.value as ApplicationStatus)}>
                        {applicationStatuses.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>{a.notes || "-"}</td>
                    <td><button className="btn-danger" onClick={() => deleteApplication(a.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
    </DashboardShell>
  );
}
