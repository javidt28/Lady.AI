import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { Application, DevDb, Lead } from "@/lib/types";

const dataPath = path.join(process.cwd(), "data", "devdb.json");

const seed: DevDb = {
  leads: [
    {
      id: randomUUID(),
      company: "OpenAI",
      role: "Forward Deployed Engineer",
      priority: "HIGH",
      fitScore: 90,
      status: "APPLIED",
      createdAt: new Date().toISOString(),
    },
  ],
  applications: [
    {
      id: randomUUID(),
      company: "OpenAI",
      role: "Forward Deployed Engineer",
      status: "APPLIED",
      notes: "Initial application submitted",
      appliedAt: new Date().toISOString(),
    },
  ],
  resumes: [],
  coverLetters: [],
};

async function ensureFile() {
  await mkdir(path.dirname(dataPath), { recursive: true });
  try {
    await readFile(dataPath, "utf8");
  } catch {
    await writeFile(dataPath, JSON.stringify(seed, null, 2), "utf8");
  }
}

export async function readDb(): Promise<DevDb> {
  await ensureFile();
  const raw = await readFile(dataPath, "utf8");
  const parsed = JSON.parse(raw) as Partial<DevDb>;
  return {
    leads: parsed.leads ?? [],
    applications: parsed.applications ?? [],
    resumes: parsed.resumes ?? [],
    coverLetters: parsed.coverLetters ?? [],
  };
}

export async function writeDb(next: DevDb): Promise<void> {
  await ensureFile();
  await writeFile(dataPath, JSON.stringify(next, null, 2), "utf8");
}

export function makeLead(input: Partial<Lead>): Lead {
  return {
    id: randomUUID(),
    company: input.company ?? "",
    role: input.role ?? "",
    priority: input.priority ?? "MEDIUM",
    fitScore: input.fitScore,
    status: input.status ?? "NEW",
    url: input.url,
    createdAt: new Date().toISOString(),
  };
}

export function makeApplication(input: Partial<Application>): Application {
  return {
    id: randomUUID(),
    company: input.company ?? "",
    role: input.role ?? "",
    status: input.status ?? "APPLIED",
    notes: input.notes,
    appliedAt: new Date().toISOString(),
  };
}
