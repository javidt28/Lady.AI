"use client";

import { useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import PageHeader from "@/components/PageHeader";

export default function Page() {
  const [workspace, setWorkspace] = useState("Javid Workspace");
  const [email, setEmail] = useState("javid@example.com");

  return (
    <DashboardShell>
      <PageHeader title="Settings" subtitle="Workspace and notification preferences." />
      <section className="glass panel">
        <h3>Workspace</h3>
        <div className="row">
          <input value={workspace} onChange={(e) => setWorkspace(e.target.value)} />
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn-primary" onClick={() => alert("Saved (UI scaffold)")}>Save Settings</button>
        </div>
      </section>
    </DashboardShell>
  );
}
