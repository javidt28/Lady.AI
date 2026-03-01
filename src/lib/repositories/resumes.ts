import { randomUUID } from "node:crypto";
import { readDb, writeDb } from "@/lib/devdb";
import { hasDatabase } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { AssetStatus } from "@/lib/types";

export async function listResumes(workspaceId: string) {
  if (!hasDatabase) {
    const db = await readDb();
    return db.resumes;
  }

  return prisma.resume.findMany({ where: { workspaceId }, orderBy: { updatedAt: "desc" } });
}

export async function createResume(
  workspaceId: string,
  input: { name?: string; targetRole?: string; status?: AssetStatus; content?: string },
) {
  if (!hasDatabase) {
    const db = await readDb();
    const item = {
      id: randomUUID(),
      name: input.name ?? "",
      targetRole: input.targetRole,
      status: input.status ?? "DRAFT",
      content: input.content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.resumes.unshift(item);
    await writeDb(db);
    return item;
  }

  return prisma.resume.create({
    data: {
      workspaceId,
      name: input.name ?? "",
      targetRole: input.targetRole,
      status: input.status ?? "DRAFT",
      content: input.content,
    },
  });
}

export async function updateResume(
  workspaceId: string,
  id: string,
  patch: Partial<{ name: string; targetRole: string; status: AssetStatus; content: string }>,
) {
  if (!hasDatabase) {
    const db = await readDb();
    const idx = db.resumes.findIndex((x) => x.id === id);
    if (idx < 0) return null;
    db.resumes[idx] = { ...db.resumes[idx], ...patch, updatedAt: new Date().toISOString() };
    await writeDb(db);
    return db.resumes[idx];
  }

  const existing = await prisma.resume.findFirst({ where: { id, workspaceId } });
  if (!existing) return null;
  return prisma.resume.update({ where: { id }, data: patch });
}

export async function removeResume(workspaceId: string, id: string) {
  if (!hasDatabase) {
    const db = await readDb();
    const before = db.resumes.length;
    db.resumes = db.resumes.filter((x) => x.id !== id);
    await writeDb(db);
    return db.resumes.length !== before;
  }

  const existing = await prisma.resume.findFirst({ where: { id, workspaceId } });
  if (!existing) return false;
  await prisma.resume.delete({ where: { id } });
  return true;
}
