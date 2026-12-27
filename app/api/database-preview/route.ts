import { NextResponse } from "next/server";
import { reportSchema } from "@/lib/domain";
import { z } from "zod";
const rowSchema = reportSchema.omit({contact:true}).extend({ id: z.string(), status: z.enum(["Pending","In progress","Resolved"]), created_at: z.string() });
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  try {
    const endpoint = new URL("/rest/v1/complaints", url);
    endpoint.searchParams.set("select", "id,title,description,category,severity,status,location,latitude,longitude,created_at");
    endpoint.searchParams.set("order", "created_at.desc");
    endpoint.searchParams.set("limit", "100");
    const response = await fetch(endpoint, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store" });
    if (!response.ok) return NextResponse.json({ error: "Database preview is unavailable." }, { status: 502 });
    const rows = z.array(rowSchema).parse(await response.json());
    return NextResponse.json({ reports: rows });
  } catch { return NextResponse.json({ error: "Database preview is unavailable." }, { status: 502 }); }
}
