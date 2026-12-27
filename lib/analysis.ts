import { z } from "zod";
import { categories, severities, departments, categoryDepartment, type Category, type Severity, type Department } from "./domain";

export const analysisInput = z.object({
  title: z.string().trim().min(5).max(120),
  description: z.string().trim().min(15).max(2000),
  image: z.string().startsWith("data:image/").max(1500000).optional(),
  existing: z.array(z.object({ id: z.string(), title: z.string() })).max(500).default([])
});
export const analysisOutput = z.object({
  category: z.enum(categories), severity: z.enum(severities), department: z.enum(departments),
  summary: z.string().min(1).max(500)
});
export type Analysis = z.infer<typeof analysisOutput> & {
  method: "rules" | "provider"; duplicates: { id: string; title: string }[]; imageAnalyzed: boolean;
};
const keywords: [Category, RegExp][] = [
  ["Water leakage", /\b(leak|leakage|leaking|pipe|tap|water main)\b/i],
  ["Drainage problems", /\b(drain|drainage|sewer|flood|flooding|stormwater)\b/i],
  ["Streetlight failure", /\b(streetlight|streetlights|lamp|lighting|flicker)\b/i],
  ["Garbage accumulation", /\b(garbage|waste|trash|litter|bins|rubbish)\b/i],
  ["Road damage", /\b(pothole|potholes|road|asphalt|pavement|crack)\b/i],
  ["Public property damage", /\b(bench|park|sign|property|playground)\b/i]
];
const words = (s: string) => new Set(s.toLowerCase().match(/[a-z0-9]{3,}/g) ?? []);
export function findDuplicates(title: string, existing: { id: string; title: string }[]) {
  const a = words(title);
  return existing.filter(e => {
    const b = words(e.title);
    const overlap = [...a].filter(w => b.has(w)).length;
    return overlap >= 2 && overlap / Math.max(a.size, b.size) >= 0.6;
  }).slice(0, 5);
}
export function rulesAnalysis(input: z.infer<typeof analysisInput>): Analysis {
  const content = input.title + " " + input.description;
  const category = keywords.find(([, pattern]) => pattern.test(content))?.[0] ?? "Other";
  const severity: Severity = /\b(danger|dangerous|injury|injured|accident|flooding|collapse|urgent|hazard)\b/i.test(content) ? "High" :
    /\b(minor|small|flicker|slight)\b/i.test(content) ? "Low" : "Medium";
  const summary = input.description.length > 180 ? input.description.slice(0, 177).trimEnd() + "…" : input.description;
  const department: Department = categoryDepartment[category];
  return { category, severity, department, summary, method: "rules", duplicates: findDuplicates(input.title, input.existing), imageAnalyzed: false };
}
