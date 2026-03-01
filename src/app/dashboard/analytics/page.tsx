import DashboardShell from "@/components/DashboardShell";
import PageHeader from "@/components/PageHeader";

const cards = [
  ["Conversion to Screen", "32%"],
  ["Conversion to Interview", "14%"],
  ["Avg days to response", "6.2"],
  ["Weekly applications", "8"],
];

export default function Page() {
  return (
    <DashboardShell>
      <PageHeader title="Analytics" subtitle="Performance insights for your pipeline." />
      <section className="kpi-grid">{cards.map(([k, v]) => <article className="glass kpi" key={k}><div className="label">{k}</div><div className="value">{v}</div></article>)}</section>
    </DashboardShell>
  );
}
