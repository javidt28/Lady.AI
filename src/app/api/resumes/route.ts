import { createResume, listResumes } from "@/lib/repositories/resumes";
import { getTenantContext } from "@/lib/tenant";

export async function GET() {
  try {
    const tenant = await getTenantContext();
    const items = await listResumes(tenant.workspaceId!);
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
    const item = await createResume(tenant.workspaceId!, body);
    if (!item.name) return Response.json({ error: "name is required" }, { status: 400 });
    return Response.json({ item }, { status: 201 });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json({ error: "Unexpected error" }, { status: 500 });
  }
}
