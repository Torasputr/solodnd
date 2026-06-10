export type MessageRole = "dm" | "player" | "system";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export interface Character {
  name: string;
  class: string;
  level: number;
  hp: number;
  maxHp: number;
  inventory: string[];
}

export interface GameState {
  campaignName: string;
  location: string;
  character: Character;
  messages: Message[];
}
