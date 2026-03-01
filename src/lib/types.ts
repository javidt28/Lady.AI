export type LeadStatus =
  | "NEW"
  | "SHORTLISTED"
  | "APPLIED"
  | "SCREEN"
  | "INTERVIEW"
  | "OFFER"
  | "REJECTED";

export type ApplicationStatus =
  | "APPLIED"
  | "SCREEN"
  | "INTERVIEW"
  | "OFFER"
  | "REJECTED"
  | "WITHDRAWN";

export type Priority = "HIGH" | "MEDIUM" | "LOW";

export interface Lead {
  id: string;
  company: string;
  role: string;
  priority: Priority;
  fitScore?: number;
  status: LeadStatus;
  url?: string;
  createdAt: string;
}

export interface Application {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  notes?: string;
  appliedAt: string;
}

export type AssetStatus = "DRAFT" | "READY" | "SENT";

export interface Resume {
  id: string;
  name: string;
  targetRole?: string;
  status: AssetStatus;
  content?: string;
  updatedAt: string;
  createdAt: string;
}

export interface CoverLetter {
  id: string;
  company: string;
  role: string;
  status: AssetStatus;
  content?: string;
  updatedAt: string;
  createdAt: string;
}

export interface DevDb {
  leads: Lead[];
  applications: Application[];
  resumes: Resume[];
  coverLetters: CoverLetter[];
}
