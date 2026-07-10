import { NextRequest, NextResponse } from "next/server";

// Server-side proxy to Anthropic Claude API.
// Usage: POST /api/claude with JSON { prompt: string, model?: string, max_tokens?: number }
// Set your API key in environment: CLAUDE_API_KEY

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { prompt, model = "claude-2.1", max_tokens = 1000 } = body;

  if (!prompt || typeof prompt !== "string") {
    return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
  }

  const key = process.env.CLAUDE_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "Missing CLAUDE_API_KEY on server" }, { status: 500 });
  }

  try {
    const payload = {
      model,
      prompt,
      max_tokens_to_sample: max_tokens,
    } as any;

    const res = await fetch("https://api.anthropic.com/v1/complete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return NextResponse.json({ error: "Claude API error", details: data }, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
  }
}
