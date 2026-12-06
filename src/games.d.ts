export interface Game {
  id: string;
  progressId: string;
  name: string;
  tagline: string;
  genre: string;
  url: string;
  repo: string;
  daily?: { label: string; hash: string };
  isNew?: boolean;
  accent: string;
  preview: string;
  description: string;
  article: string;
}
export const games: Game[];
export const stories: string[];
export const storyNames: Record<string, string>;
export const SITE: string;
