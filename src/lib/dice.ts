export interface RollResult {
  notation: string;
  total: number;
  rolls: number[];
}

export function roll(notation: string): RollResult {
  const match = notation.match(/^d(\d+)$/i);
  if (!match) {
    throw new Error("Use d4, d6, d8, d10, d12, or d20");
  }
  const sides = Number(match[1]);
  const value = Math.floor(Math.random() * sides) + 1;
  return {
    notation: notation.toLowerCase(),
    total: value,
    rolls: [value],
  };
}

export const DICE_TYPES = ["d4", "d6", "d8", "d10", "d12", "d20"] as const;
