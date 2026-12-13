"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Download, FileCode2, Globe, Palette, Search, X } from "lucide-react";
import { IDE_FILES, PROFILE } from "@/data/portfolio";
import { THEME_LIST } from "@/data/themes";
import type { Locale, ThemeId } from "@/types/ide";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  onOpenFile: (fileId: string) => void;
  onSelectTheme: (themeId: ThemeId) => void;
  onToggleLocale: () => void;
}

export function CommandPalette({
  open,
  onClose,
  locale,
  onOpenFile,
  onSelectTheme,
  onToggleLocale,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setQuery("");
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    if (
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype)
    ) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return IDE_FILES;
    return IDE_FILES.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.path.toLowerCase().includes(q) ||
        f.summary[locale].toLowerCase().includes(q)
    );
  }, [query, locale]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="command-palette-title"
      className="ide-dialog w-[min(92vw,580px)] rounded-lg border p-0 shadow-2xl"
      style={{
        backgroundColor: "var(--ide-sidebar)",
        borderColor: "var(--ide-border)",
        color: "var(--ide-text)",
      }}
    >
      <div
        className="flex items-center gap-2 border-b px-3 py-2.5"
        style={{ borderColor: "var(--ide-border)" }}
      >
        <Search className="h-4 w-4 shrink-0 opacity-70" />
        <h1 id="command-palette-title" className="sr-only">
          {locale === "id" ? "Pencarian Cepat File" : "Quick Open Command Palette"}
        </h1>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            locale === "id"
              ? "Ketik nama file (posneta.kt, skills.dart, server.sh)..."
              : "Type a file name (posneta.kt, skills.dart, server.sh)..."
          }
          className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
          style={{ color: "var(--ide-text)" }}
          autoFocus
        />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={locale === "id" ? "Tutup pencarian" : "Close command palette"}
          className="rounded p-1 transition hover:opacity-80"
          style={{ color: "var(--ide-text-muted)" }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="ide-scroller max-h-[60vh] overflow-y-auto p-2">
        <div
          className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--ide-text-muted)" }}
        >
          {locale === "id" ? "File Workspace" : "Workspace Files"}
        </div>
        {filteredFiles.map((file) => (
          <button
            key={file.id}
            type="button"
            onClick={() => {
              onOpenFile(file.id);
              dialogRef.current?.close();
            }}
            className="flex w-full items-center justify-between gap-3 rounded px-2.5 py-2 text-left text-sm transition hover:bg-[var(--ide-hover)]"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <FileCode2
                className="h-4 w-4 shrink-0"
                style={{ color: file.badgeColor }}
              />
              <span className="font-mono text-xs font-medium">{file.path}</span>
            </span>
            <span
              className="truncate text-xs"
              style={{ color: "var(--ide-text-muted)" }}
            >
              {file.summary[locale]}
            </span>
          </button>
        ))}

        {!query && (
          <>
            <div
              className="mt-2 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--ide-text-muted)" }}
            >
              {locale === "id" ? "Aksi Cepat" : "Quick Actions"}
            </div>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {THEME_LIST.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => {
                    onSelectTheme(theme.id);
                    dialogRef.current?.close();
                  }}
                  className="flex items-center gap-2 rounded px-2.5 py-1.5 text-left text-xs transition hover:bg-[var(--ide-hover)]"
                >
                  <Palette
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: theme.accentHex }}
                  />
                  <span>Theme: {theme.name}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  onToggleLocale();
                  dialogRef.current?.close();
                }}
                className="flex items-center gap-2 rounded px-2.5 py-1.5 text-left text-xs transition hover:bg-[var(--ide-hover)]"
              >
                <Globe className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {locale === "id"
                    ? "Switch Language -> English (EN)"
                    : "Ganti Bahasa -> Indonesia (ID)"}
                </span>
              </button>
              <a
                href={PROFILE.cvPath}
                download="CV-Devi-Akbar.pdf"
                onClick={() => dialogRef.current?.close()}
                className="flex items-center gap-2 rounded px-2.5 py-1.5 text-left text-xs transition hover:bg-[var(--ide-hover)]"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {locale === "id" ? "Unduh CV - Devi Akbar.pdf" : "Download CV - Devi Akbar.pdf"}
                </span>
              </a>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
