"use client";

import { CharacterPanel } from "@/components/play/CharacterPanel";
import { ChatPanel } from "@/components/play/ChatPanel";
import { Header } from "@/components/play/Header";
import { useGameSession } from "@/hooks/useGameSession";

export default function Home() {
  const { messages, isLoading, sendMessage, rollDice } = useGameSession();

  return (
    <div className="flex h-screen flex-col bg-zinc-950 text-zinc-100">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <CharacterPanel />
        <ChatPanel
          messages={messages}
          isLoading={isLoading}
          onSend={sendMessage}
          onRoll={rollDice}
        />
      </div>
    </div>
  );
}
