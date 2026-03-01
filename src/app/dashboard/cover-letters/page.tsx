"use client";

import { FormEvent, useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import PageHeader from "@/components/PageHeader";
import { assetStatuses } from "@/lib/constants";
import { AssetStatus, CoverLetter } from "@/lib/types";

export default function Page() {
  const [items, setItems] = useState<CoverLetter[]>([]);
  const [form, setForm] = useState({ company: "", role: "", status: "DRAFT" as AssetStatus, content: "" });

  async function load() {
    const data = await fetch("/api/cover-letters", { cache: "no-store" }).then((r) => r.json());
    setItems(data.items ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function add(e: FormEvent) {
    e.preventDefault();
    await fetch("/api/cover-letters", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(form) });
    setForm({ company: "", role: "", status: "DRAFT", content: "" });
    await load();
  }

  async function setStatus(id: string, status: AssetStatus) {
    await fetch(`/api/cover-letters/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) });
    await load();
  }

  async function remove(id: string) {
    await fetch(`/api/cover-letters/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <DashboardShell>
      <PageHeader title="Cover Letters" subtitle="Create and manage company-specific letters." right={<button className="btn-ghost" onClick={load}>Refresh</button>} />
      <section className="glass panel">
        <h3>Create cover letter</h3>
        <form className="row" onSubmit={add}>
          <input required placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <input required placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as AssetStatus })}>{assetStatuses.map((s) => <option key={s}>{s}</option>)}</select>
          <textarea placeholder="Letter draft" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} style={{ minHeight: 100, borderRadius: 12, border: "1px solid var(--border)", background: "#0a1226", color: "var(--text)", padding: 10 }} />
          <button className="btn-primary">Add Cover Letter</button>
        </form>
      </section>

      <section className="glass panel">
        <h3>Cover letters ({items.length})</h3>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Company</th><th>Role</th><th>Status</th><th>Updated</th><th /></tr></thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id}>
                  <td>{c.company}</td>
                  <td>{c.role}</td>
                  <td><select value={c.status} onChange={(e) => setStatus(c.id, e.target.value as AssetStatus)}>{assetStatuses.map((s) => <option key={s}>{s}</option>)}</select></td>
                  <td>{new Date(c.updatedAt).toLocaleDateString()}</td>
                  <td><button className="btn-danger" onClick={() => remove(c.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  );
}
