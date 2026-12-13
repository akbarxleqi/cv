"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Blocks,
  ChevronDown,
  ChevronRight,
  Code2,
  Columns2,
  Download,
  Eye,
  FileCode2,
  Files,
  Folder,
  FolderOpen,
  GitBranch,
  Globe,
  Menu,
  Palette,
  Search,
  Terminal as TerminalIcon,
  X,
} from "lucide-react";
import {
  EXPERIENCES,
  IDE_FILES,
  PROFILE,
  SKILL_GROUPS,
  UI_COPY,
} from "@/data/portfolio";
import { THEMES } from "@/data/themes";
import { renderHighlightedLine } from "@/lib/syntax";
import type { ActivityTab, Locale, ThemeId } from "@/types/ide";
import { CommandPalette } from "./CommandPalette";
import { PreviewPane } from "./PreviewPane";
import { TerminalPanel } from "./TerminalPanel";

type EditorMode = "split" | "code" | "preview";

export function VSCodePortfolio() {
  const [locale, setLocale] = useState<Locale>("id");
  const [themeId, setThemeId] = useState<ThemeId>("dark-plus");
  const [activityTab, setActivityTab] = useState<ActivityTab>("explorer");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [srcOpen, setSrcOpen] = useState(true);
  const [infraOpen, setInfraOpen] = useState(true);

  const [openTabs, setOpenTabs] = useState<string[]>([
    "readme",
    "posneta",
    "skills",
  ]);
  const [activeFileId, setActiveFileId] = useState<string>("readme");
  const [editorMode, setEditorMode] = useState<EditorMode>("split");
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState("");
  const [activeLine, setActiveLine] = useState(1);

  const copy = UI_COPY[locale];
  const theme = THEMES[themeId];

  const activeFile = useMemo(
    () => IDE_FILES.find((f) => f.id === activeFileId) ?? null,
    [activeFileId]
  );

  // Sync <html lang> attribute with selected locale
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Keyboard shortcuts: Cmd/Ctrl+P for Quick Open, Ctrl+` for Terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "p") {
        e.preventDefault();
        setPaletteOpen(true);
      } else if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleOpenFile = (fileId: string) => {
    setOpenTabs((prev) => (prev.includes(fileId) ? prev : [...prev, fileId]));
    setActiveFileId(fileId);
    setActiveLine(1);
    setMobileDrawerOpen(false);
  };

  const handleCloseTab = (fileId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenTabs((prev) => {
      const next = prev.filter((id) => id !== fileId);
      if (activeFileId === fileId) {
        setActiveFileId(next[next.length - 1] ?? "");
      }
      return next;
    });
  };

  const searchMatches = useMemo(() => {
    const q = sidebarSearch.trim().toLowerCase();
    if (!q) return [];
    return IDE_FILES.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.code[locale].toLowerCase().includes(q) ||
        f.summary[locale].toLowerCase().includes(q)
    );
  }, [sidebarSearch, locale]);

  const rootFiles = IDE_FILES.filter((f) => !f.folder);
  const srcFiles = IDE_FILES.filter((f) => f.folder === "src");
  const infraFiles = IDE_FILES.filter((f) => f.folder === "infra");

  const codeLines = activeFile ? activeFile.code[locale].split("\n") : [];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col select-none">
      <div
        className="flex items-center justify-between px-4 py-2.5 text-[11px] font-semibold tracking-wider uppercase"
        style={{ color: "var(--ide-text-muted)" }}
      >
        <span>
          {activityTab === "explorer" && copy.explorer}
          {activityTab === "search" && copy.search}
          {activityTab === "git" && copy.sourceControl}
          {activityTab === "extensions" && copy.extensions}
        </span>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          className="rounded p-0.5 lg:hidden hover:bg-[var(--ide-hover)]"
          aria-label={copy.close}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="ide-scroller flex-1 overflow-y-auto px-2 pb-4 text-xs">
        {activityTab === "explorer" && (
          <div className="space-y-0.5">
            <div
              className="flex items-center gap-1 px-1.5 py-1 text-[11px] font-bold tracking-wide uppercase"
              style={{ color: "var(--ide-text)" }}
            >
              <ChevronDown className="h-3.5 w-3.5" />
              <span>DEVI-AKBAR-PORTFOLIO</span>
            </div>

            {/* Root README.md */}
            {rootFiles
              .filter((f) => f.id === "readme")
              .map((file) => (
                <FileRow
                  key={file.id}
                  file={file}
                  active={activeFileId === file.id}
                  onClick={() => handleOpenFile(file.id)}
                  depth={1}
                />
              ))}

            {/* src/ folder */}
            <button
              type="button"
              onClick={() => setSrcOpen((v) => !v)}
              className="flex w-full items-center gap-1.5 rounded px-2 py-1 text-left hover:bg-[var(--ide-hover)]"
            >
              {srcOpen ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
              )}
              {srcOpen ? (
                <FolderOpen className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--syn-function)" }} />
              ) : (
                <Folder className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--syn-function)" }} />
              )}
              <span className="font-medium">src</span>
            </button>
            {srcOpen &&
              srcFiles.map((file) => (
                <FileRow
                  key={file.id}
                  file={file}
                  active={activeFileId === file.id}
                  onClick={() => handleOpenFile(file.id)}
                  depth={2}
                />
              ))}

            {/* infra/ folder */}
            <button
              type="button"
              onClick={() => setInfraOpen((v) => !v)}
              className="flex w-full items-center gap-1.5 rounded px-2 py-1 text-left hover:bg-[var(--ide-hover)]"
            >
              {infraOpen ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
              )}
              {infraOpen ? (
                <FolderOpen className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--syn-type)" }} />
              ) : (
                <Folder className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--syn-type)" }} />
              )}
              <span className="font-medium">infra</span>
            </button>
            {infraOpen &&
              infraFiles.map((file) => (
                <FileRow
                  key={file.id}
                  file={file}
                  active={activeFileId === file.id}
                  onClick={() => handleOpenFile(file.id)}
                  depth={2}
                />
              ))}

            {/* package.json */}
            {rootFiles
              .filter((f) => f.id === "package")
              .map((file) => (
                <FileRow
                  key={file.id}
                  file={file}
                  active={activeFileId === file.id}
                  onClick={() => handleOpenFile(file.id)}
                  depth={1}
                />
              ))}
          </div>
        )}

        {activityTab === "search" && (
          <div className="space-y-2.5 px-1">
            <input
              type="search"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full rounded border px-2.5 py-1.5 text-xs outline-none"
              style={{
                backgroundColor: "var(--ide-bg)",
                borderColor: "var(--ide-border)",
                color: "var(--ide-text)",
              }}
            />
            {sidebarSearch.trim() === "" ? (
              <p className="px-1 text-[11px]" style={{ color: "var(--ide-text-muted)" }}>
                {locale === "id"
                  ? "Coba ketik: Flutter, Posneta, VPS, AI, Kotlin, Garuda..."
                  : "Try typing: Flutter, Posneta, VPS, AI, Kotlin, Garuda..."}
              </p>
            ) : searchMatches.length === 0 ? (
              <p className="px-1 text-[11px]" style={{ color: "var(--ide-text-muted)" }}>
                {locale === "id" ? "Tidak ada hasil ditemukan." : "No matching files found."}
              </p>
            ) : (
              <div className="space-y-1">
                {searchMatches.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => handleOpenFile(file.id)}
                    className="w-full rounded p-2 text-left transition hover:bg-[var(--ide-hover)]"
                  >
                    <div className="font-mono font-medium" style={{ color: file.badgeColor }}>
                      {file.path}
                    </div>
                    <div className="mt-0.5 line-clamp-2 text-[11px]" style={{ color: "var(--ide-text-muted)" }}>
                      {file.summary[locale]}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {activityTab === "git" && (
          <div className="space-y-3 px-1.5">
            {EXPERIENCES.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => handleOpenFile("career")}
                className="w-full rounded-md border p-2.5 text-left transition hover:bg-[var(--ide-hover)]"
                style={{
                  borderColor: "var(--ide-border)",
                  backgroundColor: "var(--ide-bg)",
                }}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span style={{ color: "var(--syn-type)" }}>{exp.commitHash}</span>
                  <span style={{ color: "var(--ide-text-muted)" }}>{exp.period[locale]}</span>
                </div>
                <div className="mt-1 font-semibold">{exp.role}</div>
                <div className="text-[11px]" style={{ color: "var(--ide-text-muted)" }}>
                  {exp.company}
                </div>
              </button>
            ))}
          </div>
        )}

        {activityTab === "extensions" && (
          <div className="space-y-2.5 px-1.5">
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => handleOpenFile("skills")}
                className="w-full rounded-md border p-2.5 text-left transition hover:bg-[var(--ide-hover)]"
                style={{
                  borderColor: "var(--ide-border)",
                  backgroundColor: "var(--ide-bg)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{group.category[locale]}</span>
                  <span className="font-mono text-[10px]" style={{ color: "var(--syn-type)" }}>
                    {group.downloads}
                  </span>
                </div>
                <div className="mt-0.5 font-mono text-[10px]" style={{ color: "var(--ide-text-muted)" }}>
                  {group.extensionId} • {group.version}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div
      className="flex h-dvh w-screen flex-col overflow-hidden"
      style={{
        ...(theme.vars as React.CSSProperties),
        backgroundColor: "var(--ide-bg)",
        color: "var(--ide-text)",
      }}
    >
      {/* Top VS Code Title Bar */}
      <header
        className="flex h-10 shrink-0 items-center justify-between gap-2 border-b px-3 select-none"
        style={{
          backgroundColor: "var(--ide-titlebar)",
          borderColor: "var(--ide-border)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="rounded p-1 lg:hidden hover:bg-[var(--ide-hover)]"
            aria-label="Open Explorer sidebar"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>
          <span className="truncate font-mono text-xs font-medium opacity-90">
            devi-akbar-portfolio
          </span>
        </div>

        {/* Center Command Center Search Trigger */}
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="hidden max-w-md flex-1 items-center justify-center gap-2 rounded border px-3 py-1 text-xs transition hover:bg-[var(--ide-hover)] md:flex"
          style={{
            backgroundColor: "var(--ide-bg)",
            borderColor: "var(--ide-border)",
            color: "var(--ide-text-muted)",
          }}
        >
          <Search className="h-3.5 w-3.5" />
          <span className="truncate">{copy.quickOpenHint}</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="rounded p-1.5 md:hidden hover:bg-[var(--ide-hover)]"
            aria-label="Quick Open"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Prominent Bilingual Switch (ID / EN) */}
          <div
            role="group"
            aria-label={locale === "id" ? "Pilih Bahasa" : "Select Language"}
            className="inline-flex items-center rounded border p-0.5 font-mono text-[11px]"
            style={{
              backgroundColor: "var(--ide-bg)",
              borderColor: "var(--ide-border)",
            }}
          >
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className="rounded px-2 py-0.5 font-semibold transition"
              style={{
                backgroundColor:
                  locale === "id" ? "var(--ide-accent)" : "transparent",
                color: locale === "id" ? "#ffffff" : "var(--ide-text-muted)",
              }}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className="rounded px-2 py-0.5 font-semibold transition"
              style={{
                backgroundColor:
                  locale === "en" ? "var(--ide-accent)" : "transparent",
                color: locale === "en" ? "#ffffff" : "var(--ide-text-muted)",
              }}
            >
              EN
            </button>
          </div>

          <a
            href={PROFILE.cvPath}
            download="CV-Devi-Akbar.pdf"
            className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--ide-accent)" }}
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{copy.downloadCv}</span>
          </a>
        </div>
      </header>

      {/* Main IDE Body */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Left Activity Bar */}
        <nav
          aria-label="Activity Bar"
          className="flex w-12 shrink-0 flex-col items-center justify-between border-r py-2"
          style={{
            backgroundColor: "var(--ide-activity)",
            borderColor: "var(--ide-border)",
          }}
        >
          <div className="flex flex-col items-center gap-1.5">
            {(
              [
                { id: "explorer", icon: Files, label: copy.explorer },
                { id: "search", icon: Search, label: copy.search },
                { id: "git", icon: GitBranch, label: copy.sourceControl },
                { id: "extensions", icon: Blocks, label: copy.extensions },
              ] as const
            ).map(({ id, icon: Icon, label }) => {
              const active = activityTab === id && sidebarOpen;
              return (
                <button
                  key={id}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => {
                    if (activityTab === id && sidebarOpen) {
                      setSidebarOpen(false);
                    } else {
                      setActivityTab(id);
                      setSidebarOpen(true);
                      setMobileDrawerOpen(true);
                    }
                  }}
                  className="relative flex h-10 w-10 items-center justify-center rounded transition hover:text-[var(--ide-text)]"
                  style={{
                    color: active ? "var(--ide-text)" : "var(--ide-text-muted)",
                  }}
                >
                  {active && (
                    <span
                      className="absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-r"
                      style={{ backgroundColor: "var(--ide-accent)" }}
                    />
                  )}
                  <Icon className="h-5 w-5" />
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              title="Color Themes (theme.css)"
              aria-label="Open Color Themes"
              onClick={() => handleOpenFile("theme")}
              className="flex h-10 w-10 items-center justify-center rounded transition hover:text-[var(--ide-text)]"
              style={{ color: "var(--ide-text-muted)" }}
            >
              <Palette className="h-5 w-5" />
            </button>
            <button
              type="button"
              title="Toggle Terminal"
              aria-label="Toggle Terminal"
              onClick={() => setTerminalOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded transition hover:text-[var(--ide-text)]"
              style={{ color: "var(--ide-text-muted)" }}
            >
              <TerminalIcon className="h-5 w-5" />
            </button>
          </div>
        </nav>

        {/* Desktop Sidebar */}
        {sidebarOpen && (
          <aside
            className="hidden w-60 shrink-0 border-r lg:block"
            style={{
              backgroundColor: "var(--ide-sidebar)",
              borderColor: "var(--ide-border)",
            }}
          >
            {renderSidebarContent()}
          </aside>
        )}

        {/* Mobile Slide-Over Sidebar Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div
              className="w-64 max-w-[80vw] border-r shadow-2xl"
              style={{
                backgroundColor: "var(--ide-sidebar)",
                borderColor: "var(--ide-border)",
              }}
            >
              {renderSidebarContent()}
            </div>
            <button
              type="button"
              aria-label="Close sidebar overlay"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex-1 bg-black/50 backdrop-blur-[1px]"
            />
          </div>
        )}

        {/* Editor + Preview + Bottom Terminal Column */}
        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Open Editor Tabs Bar */}
          <div
            className="ide-scroller flex h-9 shrink-0 items-center overflow-x-auto border-b select-none"
            style={{
              backgroundColor: "var(--ide-tab-inactive)",
              borderColor: "var(--ide-border)",
            }}
          >
            {openTabs.map((tabId) => {
              const file = IDE_FILES.find((f) => f.id === tabId);
              if (!file) return null;
              const isActive = tabId === activeFileId;
              return (
                <div
                  key={tabId}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFileId(tabId);
                    setActiveLine(1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveFileId(tabId);
                    }
                  }}
                  className="group flex h-full shrink-0 cursor-pointer items-center gap-2 border-r px-3 text-xs transition"
                  style={{
                    backgroundColor: isActive
                      ? "var(--ide-tab-active)"
                      : "var(--ide-tab-inactive)",
                    borderColor: "var(--ide-border)",
                    borderTop: isActive
                      ? "2px solid var(--ide-accent)"
                      : "2px solid transparent",
                    color: isActive
                      ? "var(--ide-text)"
                      : "var(--ide-text-muted)",
                  }}
                >
                  <span
                    className="font-mono text-[10px] font-bold"
                    style={{ color: file.badgeColor }}
                  >
                    {file.badge}
                  </span>
                  <span className="font-mono">{file.name}</span>
                  <button
                    type="button"
                    aria-label={`Close ${file.name}`}
                    onClick={(e) => handleCloseTab(tabId, e)}
                    className="rounded p-0.5 opacity-60 transition hover:bg-[var(--ide-hover)] hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Breadcrumbs + View Mode Switcher */}
          {activeFile && (
            <div
              className="flex h-8 shrink-0 items-center justify-between gap-2 border-b px-3 text-xs"
              style={{
                backgroundColor: "var(--ide-bg)",
                borderColor: "var(--ide-border)",
                color: "var(--ide-text-muted)",
              }}
            >
              <div className="flex items-center gap-1.5 truncate font-mono text-[11px]">
                <span>devi-akbar-portfolio</span>
                {activeFile.folder && (
                  <>
                    <ChevronRight className="h-3 w-3 shrink-0" />
                    <span>{activeFile.folder}</span>
                  </>
                )}
                <ChevronRight className="h-3 w-3 shrink-0" />
                <span style={{ color: "var(--ide-text)" }}>{activeFile.name}</span>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {(
                  [
                    { id: "code", icon: Code2, label: copy.codeView },
                    { id: "split", icon: Columns2, label: copy.splitView },
                    { id: "preview", icon: Eye, label: copy.previewView },
                  ] as const
                ).map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setEditorMode(id)}
                    className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] transition ${
                      id === "split" ? "hidden md:inline-flex" : ""
                    }`}
                    style={{
                      backgroundColor:
                        editorMode === id
                          ? "color-mix(in srgb, var(--ide-accent) 25%, transparent)"
                          : "transparent",
                      color:
                        editorMode === id
                          ? "var(--ide-text)"
                          : "var(--ide-text-muted)",
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Editor Split Workspace */}
          <div className="flex min-h-0 flex-1 overflow-hidden">
            {!activeFile ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
                <FileCode2
                  className="h-12 w-12 opacity-40"
                  style={{ color: "var(--ide-accent)" }}
                />
                <p className="text-sm" style={{ color: "var(--ide-text-muted)" }}>
                  {copy.noOpenFiles}
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenFile("readme")}
                  className="rounded px-3.5 py-1.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--ide-accent)" }}
                >
                  {copy.openReadme}
                </button>
              </div>
            ) : (
              <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-12">
                {/* Code Pane */}
                {editorMode !== "preview" && (
                  <div
                    className={`ide-scroller min-h-0 overflow-auto border-r font-mono text-[13px] leading-6 ${
                      editorMode === "code"
                        ? "md:col-span-12"
                        : "hidden md:block md:col-span-6 lg:col-span-6"
                    }`}
                    style={{
                      backgroundColor: "var(--ide-bg)",
                      borderColor: "var(--ide-border)",
                    }}
                  >
                    <div className="py-3">
                      {codeLines.map((line, index) => {
                        const lineNum = index + 1;
                        const isCurrent = lineNum === activeLine;
                        return (
                          <div
                            key={lineNum}
                            onClick={() => setActiveLine(lineNum)}
                            className="flex cursor-text px-2 transition-colors"
                            style={{
                              backgroundColor: isCurrent
                                ? "color-mix(in srgb, var(--ide-hover) 85%, transparent)"
                                : "transparent",
                            }}
                          >
                            <span
                              className="w-10 shrink-0 pr-4 text-right select-none"
                              style={{
                                color: isCurrent
                                  ? "var(--ide-text)"
                                  : "var(--ide-text-muted)",
                                opacity: isCurrent ? 0.9 : 0.45,
                              }}
                            >
                              {lineNum}
                            </span>
                            <pre className="m-0 whitespace-pre font-mono">
                              {renderHighlightedLine(line, activeFile.language)}
                            </pre>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Visual + Three.js 3D Preview Pane */}
                {editorMode !== "code" && (
                  <div
                    className={`min-h-0 overflow-hidden ${
                      editorMode === "preview"
                        ? "col-span-1 md:col-span-12"
                        : "col-span-1 md:col-span-6 lg:col-span-6"
                    }`}
                  >
                    <PreviewPane
                      file={activeFile}
                      locale={locale}
                      themeId={themeId}
                      onSelectTheme={setThemeId}
                      onOpenFile={handleOpenFile}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Integrated Terminal Panel */}
          <TerminalPanel
            open={terminalOpen}
            onToggle={() => setTerminalOpen((v) => !v)}
            locale={locale}
            onOpenFile={handleOpenFile}
            onSelectTheme={setThemeId}
            onSetLocale={setLocale}
          />
        </main>
      </div>

      {/* Bottom VS Code Status Bar */}
      <footer
        className="flex h-6 shrink-0 items-center justify-between px-3 text-[11px] select-none"
        style={{
          backgroundColor: "var(--ide-statusbar)",
          color: "var(--ide-statusbar-text)",
        }}
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-medium">
            <GitBranch className="h-3 w-3" />
            main
          </span>
          <span className="hidden sm:inline opacity-90">⊗ 0  ⚠ 0</span>
          <span className="hidden md:inline opacity-90">
            ● {copy.availableForHire}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono">
          {activeFile && (
            <>
              <span className="hidden sm:inline">
                Ln {activeLine}, Col 1
              </span>
              <span className="hidden md:inline uppercase">
                {activeFile.language}
              </span>
            </>
          )}
          <span className="hidden lg:inline">UTF-8</span>
          <button
            type="button"
            onClick={() => handleOpenFile("theme")}
            className="hover:underline"
          >
            {theme.name}
          </button>
          <button
            type="button"
            onClick={() => setLocale((l) => (l === "id" ? "en" : "id"))}
            className="inline-flex items-center gap-1 rounded px-1.5 font-semibold hover:bg-white/15"
            title="Switch Language (ID / EN)"
          >
            <Globe className="h-3 w-3" />
            {locale.toUpperCase()}
          </button>
        </div>
      </footer>

      {/* Native <dialog> Quick Open Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        locale={locale}
        onOpenFile={handleOpenFile}
        onSelectTheme={setThemeId}
        onToggleLocale={() => setLocale((l) => (l === "id" ? "en" : "id"))}
      />
    </div>
  );
}

function FileRow({
  file,
  active,
  onClick,
  depth,
}: {
  file: (typeof IDE_FILES)[number];
  active: boolean;
  onClick: () => void;
  depth: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded py-1 pr-2 text-left transition hover:bg-[var(--ide-hover)]"
      style={{
        paddingLeft: `${depth * 14}px`,
        backgroundColor: active ? "var(--ide-selection)" : undefined,
        color: active ? "#ffffff" : "var(--ide-text)",
      }}
    >
      <span
        className="w-8 shrink-0 font-mono text-[9px] font-bold tracking-tight"
        style={{ color: file.badgeColor }}
      >
        {file.badge}
      </span>
      <span className="truncate font-mono text-xs">{file.name}</span>
    </button>
  );
}
