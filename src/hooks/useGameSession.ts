"use client";

import { roll } from "@/lib/dice";
import type { Message } from "@/lib/types";
import { useCallback, useState } from "react";

const INITIAL_MESSAGES: Message[] = [
  {
    id: "opening",
    role: "dm",
    content:
      "Rain hammers the tavern roof. A hooded stranger watches you from the corner. What do you do?",
    timestamp: new Date(),
  },
];

async function mockDmReply(playerText: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return `You said: "${playerText}". The stranger leans in. (Ollama not connected yet)`;
}

function newMessage(role: Message["role"], content: string): Message {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    timestamp: new Date(),
  };
}

export function useGameSession() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      setMessages((prev) => [...prev, newMessage("player", trimmed)]);
      setIsLoading(true);

      try {
        const reply = await mockDmReply(trimmed);
        setMessages((prev) => [...prev, newMessage("dm", reply)]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading],
  );

  const rollDice = useCallback((die: string) => {
    const result = roll(die);
    setMessages((prev) => [
      ...prev,
      newMessage(
        "system",
        `🎲 ${result.notation.toUpperCase()}: ${result.total}`,
      ),
    ]);
  }, []);

  return {
    messages,
    isLoading,
    sendMessage,
    rollDice,
  };
}
