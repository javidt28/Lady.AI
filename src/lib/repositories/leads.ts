import { makeLead, readDb, writeDb } from "@/lib/devdb";
import { hasDatabase } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { LeadStatus, Priority } from "@/lib/types";

export async function listLeads(workspaceId: string) {
  if (!hasDatabase) {
    const db = await readDb();
    return db.leads;
  }

  return prisma.lead.findMany({
    where: { workspaceId },
    orderBy: { createdAt: "desc" },
  });
}

export async function createLead(
  workspaceId: string,
  input: {
    company?: string;
    role?: string;
    priority?: Priority;
    fitScore?: number;
    status?: LeadStatus;
    url?: string;
  },
) {
  if (!hasDatabase) {
    const db = await readDb();
    const next = makeLead(input);
    db.leads.unshift(next);
    await writeDb(db);
    return next;
  }

  return prisma.lead.create({
    data: {
      workspaceId,
      company: input.company ?? "",
      role: input.role ?? "",
      priority: input.priority ?? "MEDIUM",
      fitScore: input.fitScore,
      status: input.status ?? "NEW",
      url: input.url,
    },
  });
}

export async function updateLead(
  workspaceId: string,
  id: string,
  patch: Partial<{ status: LeadStatus; fitScore: number; priority: Priority; url: string; company: string; role: string }>,
) {
  if (!hasDatabase) {
    const db = await readDb();
    const idx = db.leads.findIndex((l) => l.id === id);
    if (idx < 0) return null;
    db.leads[idx] = { ...db.leads[idx], ...patch };
    await writeDb(db);
    return db.leads[idx];
  }

  const existing = await prisma.lead.findFirst({ where: { id, workspaceId } });
  if (!existing) return null;

  return prisma.lead.update({ where: { id }, data: patch });
}

export async function removeLead(workspaceId: string, id: string) {
  if (!hasDatabase) {
    const db = await readDb();
    const before = db.leads.length;
    db.leads = db.leads.filter((l) => l.id !== id);
    await writeDb(db);
    return db.leads.length !== before;
  }

  const existing = await prisma.lead.findFirst({ where: { id, workspaceId } });
  if (!existing) return false;
  await prisma.lead.delete({ where: { id } });
  return true;
}
