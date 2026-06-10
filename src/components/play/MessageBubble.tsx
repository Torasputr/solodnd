import type { Message } from "@/lib/types";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isPlayer = message.role === "player";
  const isSystem = message.role === "system";

  return (
    <div
      className={`flex ${isPlayer ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-lg px-4 py-3 text-sm ${
          isPlayer
            ? "bg-zinc-700"
            : isSystem
              ? "bg-zinc-800 text-zinc-400 italic"
              : "border border-amber-500/30 bg-zinc-900"
        }`}
      >
        {!isSystem && (
          <p className="mb-1 text-xs font-semibold uppercase opacity-70">
            {isPlayer ? "You" : "Dungeon Master"}
          </p>
        )}
        <p>{message.content}</p>
      </div>
    </div>
  );
}
