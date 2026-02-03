import { NextResponse } from "next/server";

export async function POST() {
  const apiKey = process.env.OPENAI_API_KEY;
  const workflowId = process.env.CHATKIT_WORKFLOW_ID;

  if (!apiKey || !workflowId) {
    return NextResponse.json(
      { error: "Missing OPENAI_API_KEY or CHATKIT_WORKFLOW_ID" },
      { status: 500 }
    );
  }

  // Call OpenAI to create a ChatKit session
  const r = await fetch("https://api.openai.com/v1/chatkit/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "OpenAI-Beta": "chatkit_beta=v1",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      workflow: { id: workflowId },
      // simple user id for demo – you can replace later with real user identity
      user: "demo-user",
    }),
  });

  const data = await r.json();

  if (!r.ok) {
    return NextResponse.json(
      { error: "Failed to create session", details: data },
      { status: r.status }
    );
  }

  // Must return { client_secret: "..." }
  return NextResponse.json({ client_secret: data.client_secret });
}
