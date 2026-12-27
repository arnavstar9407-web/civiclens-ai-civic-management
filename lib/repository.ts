import { categoryDepartment, reportSchema, type Complaint, type Department, type ReportInput, type Severity, type Status, type WorkspaceData } from "./domain";
import { createSeed } from "./seed";
export const STORAGE_KEY = "civiclens-demo-v1";
export function loadWorkspace(): WorkspaceData {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as WorkspaceData;
      if (parsed.version === 1 && Array.isArray(parsed.complaints) && Array.isArray(parsed.notices)) return parsed;
    } catch { /* Replace unreadable demo data with the seed. */ }
  }
  const seed = createSeed();
  saveWorkspace(seed);
  return seed;
}
export function saveWorkspace(data: WorkspaceData) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
export function addComplaint(data: WorkspaceData, input: ReportInput, photo?: string, now = new Date(), id = crypto.randomUUID()): [WorkspaceData, Complaint] {
  const valid = reportSchema.parse(input);
  const at = now.toISOString();
  const complaint: Complaint = { ...valid, id: `CL-${id.slice(0, 8).toUpperCase()}`, reporter: "Demo citizen", status: "Pending",
    department: categoryDepartment[valid.category], createdAt: at, photo, history: [{ status: "Pending", at, note: "Report submitted" }] };
  return [{ ...data, complaints: [complaint, ...data.complaints], notices: [{ id, complaintId: complaint.id, message: "Your report was submitted.", at, read: false }, ...data.notices] }, complaint];
}
export function updateComplaint(data: WorkspaceData, id: string, status: Status, department: Department, severity: Severity, now = new Date()): WorkspaceData {
  const old = data.complaints.find(c => c.id === id);
  if (!old) throw new Error("Report not found");
  if (old.status === status && old.department === department && old.severity === severity) return data;
  const at = now.toISOString();
  const note = old.status !== status ? `Status changed to ${status}` : old.department !== department ? `Assigned to ${department}` : `Priority changed to ${severity}`;
  return { ...data, complaints: data.complaints.map(c => c.id === id ? { ...c, status, department, severity, history: [...c.history, { status, at, note }] } : c),
    notices: [{ id: crypto.randomUUID(), complaintId: id, message: note, at, read: false }, ...data.notices] };
}
