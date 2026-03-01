"use client";

import { FormEvent, useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import PageHeader from "@/components/PageHeader";
import { assetStatuses } from "@/lib/constants";
import { AssetStatus, Resume } from "@/lib/types";

export default function Page() {
  const [items, setItems] = useState<Resume[]>([]);
  const [form, setForm] = useState({ name: "", targetRole: "", status: "DRAFT" as AssetStatus, content: "" });

  async function load() {
    const data = await fetch("/api/resumes", { cache: "no-store" }).then((r) => r.json());
    setItems(data.items ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function add(e: FormEvent) {
    e.preventDefault();
    await fetch("/api/resumes", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(form) });
    setForm({ name: "", targetRole: "", status: "DRAFT", content: "" });
    await load();
  }

  async function setStatus(id: string, status: AssetStatus) {
    await fetch(`/api/resumes/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) });
    await load();
  }

  async function remove(id: string) {
    await fetch(`/api/resumes/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <DashboardShell>
      <PageHeader title="Resumes" subtitle="Create and manage resume variants by target role." right={<button className="btn-ghost" onClick={load}>Refresh</button>} />
      <section className="glass panel">
        <h3>Create resume variant</h3>
        <form className="row" onSubmit={add}>
          <input required placeholder="Name (e.g. AI Engineer v2)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Target role" value={form.targetRole} onChange={(e) => setForm({ ...form, targetRole: e.target.value })} />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as AssetStatus })}>{assetStatuses.map((s) => <option key={s}>{s}</option>)}</select>
          <textarea placeholder="Content / notes" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} style={{ minHeight: 100, borderRadius: 12, border: "1px solid var(--border)", background: "#0a1226", color: "var(--text)", padding: 10 }} />
          <button className="btn-primary">Add Resume</button>
        </form>
      </section>

      <section className="glass panel">
        <h3>Resume library ({items.length})</h3>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Name</th><th>Target role</th><th>Status</th><th>Updated</th><th /></tr></thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.targetRole || "-"}</td>
                  <td><select value={r.status} onChange={(e) => setStatus(r.id, e.target.value as AssetStatus)}>{assetStatuses.map((s) => <option key={s}>{s}</option>)}</select></td>
                  <td>{new Date(r.updatedAt).toLocaleDateString()}</td>
                  <td><button className="btn-danger" onClick={() => remove(r.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  );
}
