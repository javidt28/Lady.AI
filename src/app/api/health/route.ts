export async function GET() {
  return Response.json({ ok: true, service: "lady.ai", ts: new Date().toISOString() });
}
