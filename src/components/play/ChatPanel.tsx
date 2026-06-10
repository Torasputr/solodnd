"use client";

import { useState } from "react";
import { DICE_TYPES } from "@/lib/dice";
import type { Message } from "@/lib/types";
import { MessageBubble } from "./MessageBubble";

interface ChatPanelProps {
  messages: Message[];
  isLoading: boolean;
  onSend: (text: string) => void;
  onRoll: (die: string) => void;
}

export function ChatPanel({
  messages,
  isLoading,
  onSend,
  onRoll,
}: ChatPanelProps) {
  const [input, setInput] = useState("");

  function handleSend() {
    if (!input.trim() || isLoading) return;
    onSend(input);
    setInput("");
  }

  return (
    <main className="flex flex-1 flex-col overflow-hidden">
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && (
          <p className="animate-pulse text-sm text-zinc-500">
            The Dungeon Master is thinking…
          </p>
        )}
      </div>

      <div className="space-y-3 border-t border-zinc-800 p-4">
        <textarea
          className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500"
          rows={3}
          placeholder="What do you do?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          disabled={isLoading}
        />
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {DICE_TYPES.map((die) => (
              <button
                key={die}
                type="button"
                disabled={isLoading}
                onClick={() => onRoll(die)}
                className="rounded-md border border-zinc-700 px-2 py-1 text-xs hover:bg-zinc-800 disabled:opacity-50"
              >
                {die.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium hover:bg-amber-500 disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}
