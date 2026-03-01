import { createApplication, listApplications } from "@/lib/repositories/applications";
import { getTenantContext } from "@/lib/tenant";

export async function GET() {
  try {
    const tenant = await getTenantContext();
    const items = await listApplications(tenant.workspaceId!);
    return Response.json({ items });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json({ error: "Unexpected error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const tenant = await getTenantContext();
    const body = await req.json();
    const item = await createApplication(tenant.workspaceId!, body);

    if (!item.company || !item.role) {
      return Response.json({ error: "company and role are required" }, { status: 400 });
    }

    return Response.json({ item }, { status: 201 });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json({ error: "Unexpected error" }, { status: 500 });
  }
}
