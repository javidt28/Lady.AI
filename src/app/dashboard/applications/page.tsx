"use client";

import { FormEvent, useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import PageHeader from "@/components/PageHeader";
import { applicationStatuses } from "@/lib/constants";
import { Application, ApplicationStatus } from "@/lib/types";

export default function Page() {
  const [items, setItems] = useState<Application[]>([]);
  const [form, setForm] = useState({ company: "", role: "", status: "APPLIED" as ApplicationStatus, notes: "" });

  async function load() {
    const data = await fetch("/api/applications", { cache: "no-store" }).then((r) => r.json());
    setItems(data.items ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function add(e: FormEvent) {
    e.preventDefault();
    await fetch("/api/applications", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(form) });
    setForm({ company: "", role: "", status: "APPLIED", notes: "" });
    await load();
  }

  async function setStatus(id: string, status: ApplicationStatus) {
    await fetch(`/api/applications/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) });
    await load();
  }

  return (
    <DashboardShell>
      <PageHeader title="Applications" subtitle="Track submissions and move through stages." right={<button className="btn-ghost" onClick={load}>Refresh</button>} />

      <section className="glass panel">
        <h3>Create application</h3>
        <form className="row" onSubmit={add}>
          <input required placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <input required placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as ApplicationStatus })}>{applicationStatuses.map((s) => <option key={s}>{s}</option>)}</select>
          <input placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <button className="btn-primary">Add Application</button>
        </form>
      </section>

      <section className="glass panel">
        <h3>All applications ({items.length})</h3>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Company</th><th>Role</th><th>Status</th><th>Notes</th></tr></thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.id}>
                  <td>{a.company}</td>
                  <td>{a.role}</td>
                  <td><select value={a.status} onChange={(e) => setStatus(a.id, e.target.value as ApplicationStatus)}>{applicationStatuses.map((s) => <option key={s}>{s}</option>)}</select></td>
                  <td>{a.notes || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  );
}
