"use client";

import { FormEvent, useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import PageHeader from "@/components/PageHeader";
import { leadStatuses, priorities } from "@/lib/constants";
import { Lead, LeadStatus, Priority } from "@/lib/types";

export default function Page() {
  const [items, setItems] = useState<Lead[]>([]);
  const [form, setForm] = useState({ company: "", role: "", priority: "MEDIUM" as Priority, status: "NEW" as LeadStatus });

  async function load() {
    const data = await fetch("/api/leads", { cache: "no-store" }).then((r) => r.json());
    setItems(data.items ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function add(e: FormEvent) {
    e.preventDefault();
    await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(form) });
    setForm({ company: "", role: "", priority: "MEDIUM", status: "NEW" });
    await load();
  }

  async function setStatus(id: string, status: LeadStatus) {
    await fetch(`/api/leads/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) });
    await load();
  }

  return (
    <DashboardShell>
      <PageHeader title="Leads" subtitle="Manage and prioritize your opportunities." right={<button className="btn-ghost" onClick={load}>Refresh</button>} />

      <section className="glass panel">
        <h3>Create lead</h3>
        <form className="row" onSubmit={add}>
          <input required placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <input required placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <div className="cols-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}>{priorities.map((p) => <option key={p}>{p}</option>)}</select>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as LeadStatus })}>{leadStatuses.map((s) => <option key={s}>{s}</option>)}</select>
          </div>
          <button className="btn-primary">Add Lead</button>
        </form>
      </section>

      <section className="glass panel">
        <h3>All leads ({items.length})</h3>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Company</th><th>Role</th><th>Priority</th><th>Status</th></tr></thead>
            <tbody>
              {items.map((l) => (
                <tr key={l.id}>
                  <td>{l.company}</td>
                  <td>{l.role}</td>
                  <td>{l.priority}</td>
                  <td><select value={l.status} onChange={(e) => setStatus(l.id, e.target.value as LeadStatus)}>{leadStatuses.map((s) => <option key={s}>{s}</option>)}</select></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  );
}
