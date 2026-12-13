"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, Terminal as TerminalIcon, X } from "lucide-react";
import { IDE_FILES, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";
import { THEMES } from "@/data/themes";
import type { Locale, ThemeId } from "@/types/ide";

interface TerminalLine {
  id: number;
  type: "input" | "output" | "accent";
  text: string;
}

interface TerminalPanelProps {
  open: boolean;
  onToggle: () => void;
  locale: Locale;
  onOpenFile: (fileId: string) => void;
  onSelectTheme: (themeId: ThemeId) => void;
  onSetLocale: (locale: Locale) => void;
}

export function TerminalPanel({
  open,
  onToggle,
  locale,
  onOpenFile,
  onSelectTheme,
  onSetLocale,
}: TerminalPanelProps) {
  const [activeTab, setActiveTab] = useState<"terminal" | "output" | "problems">(
    "terminal"
  );
  const [command, setCommand] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: "accent",
      text: "Devi Akbar Interactive Portfolio Shell v2.0 — Static Export Ready (Vercel / GitHub / Firebase)",
    },
    {
      id: 2,
      type: "output",
      text: "Type 'help' to see available commands (whoami, projects, skills, open posneta.kt, theme tokyo-night, download cv).",
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  const pushLines = (newLines: Omit<TerminalLine, "id">[]) => {
    setLines((prev) => {
      const base = prev.length ? prev[prev.length - 1].id : 0;
      return [
        ...prev,
        ...newLines.map((item, idx) => ({ ...item, id: base + idx + 1 })),
      ];
    });
    requestAnimationFrame(() =>
      endRef.current?.scrollIntoView({ behavior: "smooth" })
    );
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const response: Omit<TerminalLine, "id">[] = [
      { type: "input", text: `dev@akbar:~/portfolio$ ${trimmed}` },
    ];

    if (lower === "help") {
      response.push({
        type: "output",
        text: "Commands: whoami | ls | open <file> | projects | skills | contact | theme <dark-plus|tokyo-night|catppuccin|monokai> | lang <id|en> | download cv | clear",
      });
    } else if (lower === "clear") {
      setLines([]);
      setCommand("");
      return;
    } else if (lower === "whoami") {
      response.push({
        type: "accent",
        text: `${PROFILE.name} — ${PROFILE.role[locale]} (${PROFILE.location})`,
      });
      response.push({ type: "output", text: PROFILE.summary[locale] });
    } else if (lower === "ls") {
      response.push({
        type: "output",
        text: IDE_FILES.map((f) => f.path).join("   "),
      });
    } else if (lower === "projects") {
      PROJECTS.forEach((p) => {
        response.push({
          type: "output",
          text: `• ${p.name} [${p.badge}] -> ${p.url}`,
        });
      });
    } else if (lower === "skills") {
      SKILL_GROUPS.forEach((g) => {
        response.push({
          type: "output",
          text: `• ${g.category[locale]}: ${g.tags.join(", ")}`,
        });
      });
    } else if (lower === "contact") {
      response.push({
        type: "accent",
        text: `Email: ${PROFILE.email} | GitHub: ${PROFILE.github} | Location: ${PROFILE.location}`,
      });
    } else if (lower === "download cv") {
      const a = document.createElement("a");
      a.href = PROFILE.cvPath;
      a.download = "CV-Devi-Akbar.pdf";
      a.click();
      response.push({
        type: "accent",
        text: "Downloading CV-Devi-Akbar.pdf...",
      });
    } else if (lower.startsWith("open ")) {
      const target = lower.replace("open ", "").trim();
      const found = IDE_FILES.find(
        (f) =>
          f.name.toLowerCase() === target ||
          f.path.toLowerCase() === target ||
          f.id.toLowerCase() === target
      );
      if (found) {
        onOpenFile(found.id);
        response.push({ type: "accent", text: `Opened ${found.path}` });
      } else {
        response.push({
          type: "output",
          text: `File not found: ${target}. Run 'ls' to list workspace files.`,
        });
      }
    } else if (lower.startsWith("theme ")) {
      const themeKey = lower.replace("theme ", "").trim() as ThemeId;
      if (themeKey in THEMES) {
        onSelectTheme(themeKey);
        response.push({
          type: "accent",
          text: `Switched theme to ${THEMES[themeKey].name}`,
        });
      } else {
        response.push({
          type: "output",
          text: "Available themes: dark-plus, tokyo-night, catppuccin, monokai",
        });
      }
    } else if (lower === "lang id" || lower === "lang en") {
      const nextLocale = lower.endsWith("id") ? "id" : "en";
      onSetLocale(nextLocale);
      response.push({
        type: "accent",
        text: `Language set to ${nextLocale.toUpperCase()}`,
      });
    } else {
      response.push({
        type: "output",
        text: `zsh: command not found: ${trimmed}. Type 'help' for valid commands.`,
      });
    }

    pushLines(response);
    setCommand("");
  };

  if (!open) {
    return (
      <div
        className="flex items-center justify-between border-t px-3 py-1 text-xs"
        style={{
          backgroundColor: "var(--ide-panel)",
          borderColor: "var(--ide-border)",
          color: "var(--ide-text-muted)",
        }}
      >
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-1.5 hover:text-[var(--ide-text)]"
        >
          <TerminalIcon className="h-3.5 w-3.5" />
          <span>TERMINAL</span>
          <ChevronUp className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono text-[11px] opacity-75">
          {locale === "id" ? "Klik untuk membuka terminal interaktif" : "Click to open interactive terminal"}
        </span>
      </div>
    );
  }

  return (
    <section
      aria-label="Integrated Terminal"
      className="flex h-44 shrink-0 flex-col border-t sm:h-48"
      style={{
        backgroundColor: "var(--ide-panel)",
        borderColor: "var(--ide-border)",
      }}
    >
      <div
        className="flex items-center justify-between border-b px-3 py-1 text-[11px] font-medium uppercase tracking-wider"
        style={{ borderColor: "var(--ide-border)" }}
      >
        <div className="flex items-center gap-4">
          {(["terminal", "output", "problems"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className="border-b-2 pb-0.5 transition"
              style={{
                borderColor:
                  activeTab === tab ? "var(--ide-accent)" : "transparent",
                color:
                  activeTab === tab
                    ? "var(--ide-text)"
                    : "var(--ide-text-muted)",
              }}
            >
              {tab === "problems" ? "PROBLEMS (0)" : tab.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggle}
            aria-label="Minimize terminal"
            className="rounded p-1 hover:bg-[var(--ide-hover)]"
            style={{ color: "var(--ide-text-muted)" }}
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggle}
            aria-label="Close terminal"
            className="rounded p-1 hover:bg-[var(--ide-hover)]"
            style={{ color: "var(--ide-text-muted)" }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {activeTab === "terminal" && (
        <div className="ide-scroller flex-1 overflow-y-auto px-3 py-2 font-mono text-xs leading-relaxed">
          {lines.map((line) => (
            <div
              key={line.id}
              className="whitespace-pre-wrap break-words"
              style={{
                color:
                  line.type === "accent"
                    ? "var(--syn-type)"
                    : line.type === "input"
                      ? "var(--syn-function)"
                      : "var(--ide-text)",
              }}
            >
              {line.text}
            </div>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(command);
            }}
            className="mt-1 flex items-center gap-2"
          >
            <span
              className="shrink-0 font-semibold"
              style={{ color: "var(--syn-string)" }}
            >
              dev@akbar:~/portfolio$
            </span>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="help"
              aria-label="Terminal command input"
              className="w-full bg-transparent outline-none"
              style={{ color: "var(--ide-text)" }}
            />
          </form>
          <div ref={endRef} />
        </div>
      )}

      {activeTab === "output" && (
        <div
          className="ide-scroller flex-1 overflow-y-auto px-3 py-2 font-mono text-xs leading-relaxed"
          style={{ color: "var(--ide-text-muted)" }}
        >
          <div>[build] Next.js static export (output: &apos;export&apos;) — Ready</div>
          <div>[pixel-art] Cozy bedroom coder canvas active (160x80 crisp pixelated)</div>
          <div>[deploy] Verified targets: Vercel, GitHub Pages, Firebase Hosting</div>
          <div>[assets] CV PDF mounted at /CV-Devi-Akbar.pdf</div>
        </div>
      )}

      {activeTab === "problems" && (
        <div className="flex flex-1 items-center gap-2 px-4 text-xs" style={{ color: "var(--syn-type)" }}>
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            {locale === "id"
              ? "0 errors, 0 warnings — Siap bergabung dan berkontribusi di tim Anda!"
              : "0 errors, 0 warnings — Clean architecture & ready for your next project!"}
          </span>
        </div>
      )}
    </section>
  );
}
