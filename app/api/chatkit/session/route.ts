import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  const workflowId = process.env.CHATKIT_WORKFLOW_ID; // match your env var name exactly

  if (!apiKey || !workflowId) {
    return NextResponse.json(
      { error: "Missing OPENAI_API_KEY or CHATKIT_WORKFLOW_ID" },
      { status: 500 }
    );
  }

  // Optional: let caller pass a user id, otherwise make one
  let user = "anonymous";
  try {
    const body = await req.json().catch(() => ({}));
    if (body?.user) user = String(body.user);
  } catch {}

  const res = await fetch("https://api.openai.com/v1/chatkit/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "OpenAI-Beta": "chatkit_beta=v1",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      workflow: { id: workflowId },
      user,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to create session", details: data },
      { status: res.status }
    );
  }

  // Must return client_secret to the browser
  return NextResponse.json({ client_secret: data.client_secret });
}

