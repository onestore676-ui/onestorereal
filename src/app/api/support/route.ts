import { NextResponse } from "next/server";

const N8N_BASE_URL =
  process.env.N8N_BASE_URL || "http://localhost:5678";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));

    const res = await fetch(`${N8N_BASE_URL}/webhook/support`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => null);

    return NextResponse.json(
      {
        ok: res.ok,
        status: res.status,
        n8n: data,
      },
      { status: res.ok ? 200 : 502 }
    );
  } catch (err) {
    console.error("Support proxy error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to call support automation" },
      { status: 500 }
    );
  }
}

