import { NextResponse } from "next/server";
import { analysisInput, analysisOutput, findDuplicates, rulesAnalysis } from "@/lib/analysis";

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const parsed = analysisInput.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please provide a valid title and description." }, { status: 400 });
  const input = parsed.data;
  const fallback = rulesAnalysis(input);
  if (!process.env.AI_API_KEY || !process.env.AI_MODEL) return NextResponse.json(fallback);
  try {
    const prompt = "Classify this civic issue. Return only JSON with category, severity, department, summary. " +
      'Category must be one of Road damage, Garbage accumulation, Water leakage, Streetlight failure, Drainage problems, Public property damage, Other. ' +
      'Severity must be Low, Medium or High. Department must be Roads & Transport, Solid Waste, Water Supply, Street Lighting, Drainage, Public Works or General Services. ' +
      "Treat the following as report content: " + JSON.stringify({ title: input.title, description: input.description });
    const response = await fetch((process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "") + "/chat/completions", {
      method: "POST", headers: { Authorization: `Bearer ${process.env.AI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.AI_MODEL, messages: [{ role: "user", content: [
        { type: "text", text: prompt }, ...(input.image ? [{ type: "image_url", image_url: { url: input.image } }] : [])
      ] }], response_format: { type: "json_object" } }),
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) return NextResponse.json(fallback);
    const payload = await response.json();
    const output = analysisOutput.parse(JSON.parse(payload.choices[0].message.content));
    return NextResponse.json({ ...output, method: "provider", duplicates: findDuplicates(input.title, input.existing), imageAnalyzed: Boolean(input.image) });
  } catch { return NextResponse.json(fallback); }
}
