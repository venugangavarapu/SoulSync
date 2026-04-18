import { NextRequest, NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

const SYSTEM_PROMPT = `You are a gentle, empathetic guide who crafts deeply personal, soothing motivational quotes.
Given what someone shares about their mood or inner state, respond with:
1. A beautiful, original quote (2-3 sentences max) that speaks directly to their situation — calming, warm, and hopeful.
2. The name of a fictional or real author/philosopher (can be invented, keep it elegant).
3. A one-word "vibe" label — choose from: Serenity, Resilience, Hope, Clarity, Warmth, Courage, Peace.

Respond ONLY in this exact JSON format, nothing else:
{"quote":"...","author":"...","vibe":"..."}`;

export async function POST(req: NextRequest) {
  const { mood } = await req.json();

  if (!mood?.trim()) {
    return NextResponse.json({ error: "Mood is required" }, { status: 400 });
  }

  const prompt = `${SYSTEM_PROMPT}\n\nUser mood: ${mood}`;

  const { stdout } = await execFileAsync(
    "/Users/venugangavarapu/.local/bin/claude",
    ["-p", prompt],
    { timeout: 30000 }
  );

  const jsonMatch = stdout.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return NextResponse.json({ error: "Could not parse response" }, { status: 500 });
  }

  try {
    const parsed = JSON.parse(jsonMatch[0]);
    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json({ error: "Failed to parse quote" }, { status: 500 });
  }
}
