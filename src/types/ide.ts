export type Locale = "id" | "en";

export type ThemeId = "dark-plus" | "tokyo-night" | "catppuccin" | "monokai";

export type ActivityTab = "explorer" | "search" | "git" | "extensions";

export type SceneMode =
  | "orbit"
  | "profile"
  | "flutter"
  | "career"
  | "neural"
  | "mobile"
  | "web"
  | "theme"
  | "playground"
  | "server"
  | "contact";

export type CodeLanguage =
  | "markdown"
  | "typescript"
  | "dart"
  | "java"
  | "python"
  | "kotlin"
  | "html"
  | "css"
  | "javascript"
  | "bash"
  | "json";

export interface IdeFile {
  id: string;
  name: string;
  path: string;
  folder?: "src" | "infra";
  language: CodeLanguage;
  badge: string;
  badgeColor: string;
  sceneMode: SceneMode;
  summary: Record<Locale, string>;
  code: Record<Locale, string>;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  description: Record<Locale, string>;
  accentHex: string;
  secondaryHex: string;
  vars: Record<string, string>;
}

export interface ProjectItem {
  id: string;
  name: string;
  badge: string;
  url: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  stack: string[];
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export interface ExperienceItem {
  id: string;
  commitHash: string;
  branch: string;
  role: string;
  company: string;
  period: Record<Locale, string>;
  points: Record<Locale, string[]>;
}

export interface SkillGroup {
  id: string;
  category: Record<Locale, string>;
  extensionId: string;
  version: string;
  downloads: string;
  tags: string[];
  summary: Record<Locale, string>;
}
