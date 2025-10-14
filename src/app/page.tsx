"use client";

import { useState, type FormEvent } from "react";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [draftMessage, setDraftMessage] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: "assistant", content: "Hi! How can I help you today?" },
    { id: 2, role: "user", content: "I need a simple chat UI." },
  ]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draftMessage.trim()) return;
    setMessages((previousMessages) => [
      ...previousMessages,
      { id: Date.now(), role: "user", content: draftMessage.trim() },
    ]);
    setDraftMessage("");
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="flex h-[80vh] w-full max-w-md flex-col rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <header className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <h1 className="text-base font-semibold">Chat</h1>
          <p className="text-xs text-zinc-500">Persona demo</p>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={
                message.role === "user"
                  ? "flex items-start justify-end gap-3"
                  : "flex items-start gap-3"
              }
            >
              {message.role === "assistant" && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-medium dark:bg-zinc-700">
                  A
                </div>
              )}
              <div
                className={
                  message.role === "user"
                    ? "max-w-[70%] rounded-2xl rounded-tr-sm bg-blue-600 px-3 py-2 text-sm text-white"
                    : "max-w-[70%] rounded-2xl rounded-tl-sm bg-zinc-100 px-3 py-2 text-sm dark:bg-zinc-800"
                }
              >
                {message.content}
              </div>
              {message.role === "user" && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-xs font-medium text-white">
                  Y
                </div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-zinc-200 p-3 dark:border-zinc-800"
        >
          <div className="flex items-center gap-2">
            <input
              value={draftMessage}
              onChange={(e) => setDraftMessage(e.target.value)}
              placeholder="Type a message..."
              className="h-10 w-full flex-1 rounded-lg border border-zinc-300 bg-transparent px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-700"
            />
            <button
              type="submit"
              className="h-10 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
