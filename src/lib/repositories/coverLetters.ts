import { randomUUID } from "node:crypto";
import { readDb, writeDb } from "@/lib/devdb";
import { hasDatabase } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { AssetStatus } from "@/lib/types";

export async function listCoverLetters(workspaceId: string) {
  if (!hasDatabase) {
    const db = await readDb();
    return db.coverLetters;
  }

  return prisma.coverLetter.findMany({ where: { workspaceId }, orderBy: { updatedAt: "desc" } });
}

export async function createCoverLetter(
  workspaceId: string,
  input: { company?: string; role?: string; status?: AssetStatus; content?: string },
) {
  if (!hasDatabase) {
    const db = await readDb();
    const item = {
      id: randomUUID(),
      company: input.company ?? "",
      role: input.role ?? "",
      status: input.status ?? "DRAFT",
      content: input.content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.coverLetters.unshift(item);
    await writeDb(db);
    return item;
  }

  return prisma.coverLetter.create({
    data: {
      workspaceId,
      company: input.company ?? "",
      role: input.role ?? "",
      status: input.status ?? "DRAFT",
      content: input.content,
    },
  });
}

export async function updateCoverLetter(
  workspaceId: string,
  id: string,
  patch: Partial<{ company: string; role: string; status: AssetStatus; content: string }>,
) {
  if (!hasDatabase) {
    const db = await readDb();
    const idx = db.coverLetters.findIndex((x) => x.id === id);
    if (idx < 0) return null;
    db.coverLetters[idx] = { ...db.coverLetters[idx], ...patch, updatedAt: new Date().toISOString() };
    await writeDb(db);
    return db.coverLetters[idx];
  }

  const existing = await prisma.coverLetter.findFirst({ where: { id, workspaceId } });
  if (!existing) return null;
  return prisma.coverLetter.update({ where: { id }, data: patch });
}

export async function removeCoverLetter(workspaceId: string, id: string) {
  if (!hasDatabase) {
    const db = await readDb();
    const before = db.coverLetters.length;
    db.coverLetters = db.coverLetters.filter((x) => x.id !== id);
    await writeDb(db);
    return db.coverLetters.length !== before;
  }

  const existing = await prisma.coverLetter.findFirst({ where: { id, workspaceId } });
  if (!existing) return false;
  await prisma.coverLetter.delete({ where: { id } });
  return true;
}
