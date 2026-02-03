"use client";

import { ChatKit, useChatKit } from "@openai/chatkit-react";

export default function Page() {
  const { control } = useChatKit({
    api: {
      async getClientSecret(existing) {
        // simple V1: always create a new one (good enough for your demo)
        // later you can implement refresh if you want
        const res = await fetch("/api/chatkit/session", { method: "POST" });
        const { client_secret } = await res.json();
        return client_secret;
      },
    },
  });

  return (
    <main className="h-screen w-screen flex items-center justify-center">
      <ChatKit control={control} className="h-[700px] w-[420px]" />
    </main>
  );
}
