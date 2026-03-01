import { makeApplication, readDb, writeDb } from "@/lib/devdb";
import { hasDatabase } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { ApplicationStatus } from "@/lib/types";

export async function listApplications(workspaceId: string) {
  if (!hasDatabase) {
    const db = await readDb();
    return db.applications;
  }

  return prisma.application.findMany({
    where: { workspaceId },
    orderBy: { appliedAt: "desc" },
  });
}

export async function createApplication(
  workspaceId: string,
  input: { company?: string; role?: string; status?: ApplicationStatus; notes?: string },
) {
  if (!hasDatabase) {
    const db = await readDb();
    const next = makeApplication(input);
    db.applications.unshift(next);
    await writeDb(db);
    return next;
  }

  return prisma.application.create({
    data: {
      workspaceId,
      company: input.company ?? "",
      role: input.role ?? "",
      status: input.status ?? "APPLIED",
      notes: input.notes,
    },
  });
}

export async function updateApplication(
  workspaceId: string,
  id: string,
  patch: Partial<{ status: ApplicationStatus; notes: string; company: string; role: string }>,
) {
  if (!hasDatabase) {
    const db = await readDb();
    const idx = db.applications.findIndex((a) => a.id === id);
    if (idx < 0) return null;
    db.applications[idx] = { ...db.applications[idx], ...patch };
    await writeDb(db);
    return db.applications[idx];
  }

  const existing = await prisma.application.findFirst({ where: { id, workspaceId } });
  if (!existing) return null;

  return prisma.application.update({ where: { id }, data: patch });
}

export async function removeApplication(workspaceId: string, id: string) {
  if (!hasDatabase) {
    const db = await readDb();
    const before = db.applications.length;
    db.applications = db.applications.filter((a) => a.id !== id);
    await writeDb(db);
    return db.applications.length !== before;
  }

  const existing = await prisma.application.findFirst({ where: { id, workspaceId } });
  if (!existing) return false;
  await prisma.application.delete({ where: { id } });
  return true;
}
