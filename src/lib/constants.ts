export const leadStatuses = [
  "NEW",
  "SHORTLISTED",
  "APPLIED",
  "SCREEN",
  "INTERVIEW",
  "OFFER",
  "REJECTED",
] as const;

export const applicationStatuses = [
  "APPLIED",
  "SCREEN",
  "INTERVIEW",
  "OFFER",
  "REJECTED",
  "WITHDRAWN",
] as const;

export const priorities = ["HIGH", "MEDIUM", "LOW"] as const;

export const assetStatuses = ["DRAFT", "READY", "SENT"] as const;
