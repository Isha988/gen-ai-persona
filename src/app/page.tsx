"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [draftMessage, setDraftMessage] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: "assistant", content: "Hi! How can I help you today?" },
  ]);
  const [loading, setLoading] = useState(false);
  const lastMessageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [messages]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    setLoading(true);
    event.preventDefault();
    if (!draftMessage.trim()) return;
    const userMessage = draftMessage.trim();
    setMessages((previousMessages) => [
      ...previousMessages,
      { id: Date.now(), role: "user", content: userMessage },
    ]);
    setDraftMessage("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, history: messages }),
      });
      if (!response.ok) {
        throw new Error("Failed to fetch assistant response");
      }
      const data: { message?: string } = await response.json();
      const assistantContent = data?.message ?? "No response received.";
      setMessages((previousMessages) => [
        ...previousMessages,
        { id: Date.now(), role: "assistant", content: assistantContent },
      ]);
    } catch {
      setMessages((previousMessages) => [
        ...previousMessages,
        {
          id: Date.now(),
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="flex h-[90vh] w-full max-w-5xl flex-col rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <header className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <h1 className="text-base font-semibold">Chat</h1>
          <p className="text-xs text-zinc-500">Persona demo</p>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 no-scrollbar">
          {messages.map((message, index) => (
            <div
              key={message.id}
              ref={index === messages.length - 1 ? lastMessageRef : undefined}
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
                    ? "max-w-[80%] rounded-2xl rounded-tr-sm bg-blue-600 px-3 py-2 text-sm text-white"
                    : "max-w-[80%] rounded-2xl rounded-tl-sm bg-zinc-100 px-3 py-2 text-sm dark:bg-zinc-800"
                }
              >
                {message.role === "assistant" ? (
                  <div className="markdown">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  message.content
                )}
              </div>
              {message.role === "user" && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-xs font-medium text-white">
                  Y
                </div>
              )}
            </div>
          ))}
          {loading ? (
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-medium dark:bg-zinc-700">
                A
              </div>
              <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-zinc-100 px-3 py-2 text-sm dark:bg-zinc-800">
                <div className="typing-indicator">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
              </div>
            </div>
          ) : null}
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
