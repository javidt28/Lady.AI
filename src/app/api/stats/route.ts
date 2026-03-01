import { listApplications } from "@/lib/repositories/applications";
import { listLeads } from "@/lib/repositories/leads";
import { getTenantContext } from "@/lib/tenant";

export async function GET() {
  try {
    const tenant = await getTenantContext();
    const [applications, leads] = await Promise.all([
      listApplications(tenant.workspaceId!),
      listLeads(tenant.workspaceId!),
    ]);

    const byApplicationStatus = applications.reduce<Record<string, number>>(
      (acc, row) => {
        acc[row.status] = (acc[row.status] ?? 0) + 1;
        return acc;
      },
      {},
    );

    const byLeadStatus = leads.reduce<Record<string, number>>((acc, row) => {
      acc[row.status] = (acc[row.status] ?? 0) + 1;
      return acc;
    }, {});

    return Response.json({
      totals: {
        leads: leads.length,
        applications: applications.length,
      },
      byApplicationStatus,
      byLeadStatus,
    });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json({ error: "Unexpected error" }, { status: 500 });
  }
}
