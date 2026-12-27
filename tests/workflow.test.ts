import { describe, expect, it } from "vitest";
import { reportSchema, type ReportInput } from "@/lib/domain";
import { createSeed } from "@/lib/seed";
import { addComplaint, updateComplaint } from "@/lib/repository";
import { analysisInput, rulesAnalysis } from "@/lib/analysis";

const input: ReportInput = { title: "Large pothole on Main Road", description: "A dangerous pothole is affecting traffic near the crossing.",
  category: "Road damage", severity: "High", location: "Main Road", latitude: 12.97, longitude: 77.60 };
describe("report workflow", () => {
  it("validates report fields and coordinates", () => {
    expect(reportSchema.safeParse(input).success).toBe(true);
    expect(reportSchema.safeParse({ ...input, title: "Hi", latitude: 91 }).success).toBe(false);
  });
  it("creates a reference, history and notification, then records an update", () => {
    const seed = createSeed(new Date("2026-01-01T00:00:00Z"));
    const [added, report] = addComplaint(seed, input, undefined, new Date("2026-01-02T00:00:00Z"), "abcdef12-1234");
    expect(report.id).toBe("CL-ABCDEF12");
    expect(added.complaints).toHaveLength(seed.complaints.length + 1);
    expect(added.notices[0].complaintId).toBe(report.id);
    const updated = updateComplaint(added, report.id, "Resolved", "Roads & Transport", "Medium", new Date("2026-01-03T00:00:00Z"));
    expect(updated.complaints[0].status).toBe("Resolved");
    expect(updated.complaints[0].history).toHaveLength(2);
    expect(updated.notices[0].message).toContain("Resolved");
    expect(seed.complaints).toHaveLength(12);
  });
  it("labels rule suggestions and detects similar titles", () => {
    const parsed = analysisInput.parse({ title: input.title, description: input.description, existing: [{id:"CL-1",title:input.title}] });
    const result = rulesAnalysis(parsed);
    expect(result).toMatchObject({ category: "Road damage", severity: "High", method: "rules", imageAnalyzed: false });
    expect(result.duplicates[0].id).toBe("CL-1");
  });
});
