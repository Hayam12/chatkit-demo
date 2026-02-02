"use client";

import { ChatKit, useChatKit } from "@openai/chatkit-react";

export default function Page() {
  const { control } = useChatKit({
    api: {
      async getClientSecret(existingClientSecret) {
        // For now: ignore refresh, always create a new session
        const res = await fetch("/api/chatkit/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Failed to create session");

        return data.client_secret;
      },
    },
  });

  return (
    <main style={{ height: "100vh" }}>
      <ChatKit control={control} className="h-full w-full" />
    </main>
  );
}
