import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/analyze/route";
afterEach(() => vi.unstubAllEnvs());
describe("analysis endpoint", () => {
  it("rejects invalid input", async () => {
    const response = await POST(new Request("http://localhost/api/analyze", {method:"POST", body:JSON.stringify({title:"Hi"})}));
    expect(response.status).toBe(400);
  });
  it("returns an explicitly labelled fallback without a provider", async () => {
    vi.stubEnv("AI_API_KEY", ""); vi.stubEnv("AI_MODEL", "");
    const response = await POST(new Request("http://localhost/api/analyze", {method:"POST", body:JSON.stringify({title:"Leaking water pipe",description:"A pipe is leaking water onto the road."})}));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({method:"rules", category:"Water leakage", imageAnalyzed:false});
  });
});
