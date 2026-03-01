import { removeLead, updateLead } from "@/lib/repositories/leads";
import { getTenantContext } from "@/lib/tenant";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const tenant = await getTenantContext();
    const body = await req.json();
    const { id } = await params;
    const item = await updateLead(tenant.workspaceId!, id, body);

    if (!item) return Response.json({ error: "lead not found" }, { status: 404 });
    return Response.json({ item });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json({ error: "Unexpected error" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const tenant = await getTenantContext();
    const { id } = await params;
    const ok = await removeLead(tenant.workspaceId!, id);
    if (!ok) return Response.json({ error: "lead not found" }, { status: 404 });
    return new Response(null, { status: 204 });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json({ error: "Unexpected error" }, { status: 500 });
  }
}
