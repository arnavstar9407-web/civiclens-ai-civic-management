import { z } from "zod";

export const categories = ["Road damage", "Garbage accumulation", "Water leakage", "Streetlight failure", "Drainage problems", "Public property damage", "Other"] as const;
export const severities = ["Low", "Medium", "High"] as const;
export const statuses = ["Pending", "In progress", "Resolved"] as const;
export const departments = ["Roads & Transport", "Solid Waste", "Water Supply", "Street Lighting", "Drainage", "Public Works", "General Services"] as const;
export type Category = typeof categories[number];
export type Severity = typeof severities[number];
export type Status = typeof statuses[number];
export type Department = typeof departments[number];
export const reportSchema = z.object({
  title: z.string().trim().min(5, "Enter at least 5 characters").max(120),
  description: z.string().trim().min(15, "Enter at least 15 characters").max(2000),
  category: z.enum(categories),
  severity: z.enum(severities),
  location: z.string().trim().min(3, "Enter a location").max(160),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  contact: z.string().trim().max(160).optional()
});
export type ReportInput = z.infer<typeof reportSchema>;
export type HistoryEntry = { status: Status; at: string; note: string };
export type Complaint = ReportInput & {
  id: string; reporter: string; status: Status; department: Department;
  createdAt: string; history: HistoryEntry[]; photo?: string;
};
export type Notice = { id: string; complaintId: string; message: string; at: string; read: boolean };
export type WorkspaceData = { version: 1; complaints: Complaint[]; notices: Notice[] };
export const categoryDepartment: Record<Category, Department> = {
  "Road damage": "Roads & Transport", "Garbage accumulation": "Solid Waste",
  "Water leakage": "Water Supply", "Streetlight failure": "Street Lighting",
  "Drainage problems": "Drainage", "Public property damage": "Public Works", Other: "General Services"
};
export const formatDate = (date: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(date));
