"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Check,
  CloudRain,
  Cpu,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Palette,
  Server,
  Smartphone,
} from "lucide-react";
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  UI_COPY,
} from "@/data/portfolio";
import { THEME_LIST, THEMES } from "@/data/themes";
import type { IdeFile, Locale, ThemeId } from "@/types/ide";
import { PixelCoderScene } from "./PixelCoderScene";

interface PreviewPaneProps {
  file: IdeFile;
  locale: Locale;
  themeId: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  onOpenFile: (fileId: string) => void;
}

export function PreviewPane({
  file,
  locale,
  themeId,
  onSelectTheme,
  onOpenFile,
}: PreviewPaneProps) {
  const theme = THEMES[themeId];
  const copy = UI_COPY[locale];
  const [rain, setRain] = useState(false);
  const [speed, setSpeed] = useState(1);

  return (
    <div
      className="ide-scroller flex h-full flex-col overflow-y-auto p-4 sm:p-5"
      style={{ backgroundColor: "var(--ide-bg)" }}
    >
      {/* Cozy Pixel Art Bedroom Coder Stage */}
      <div
        className="relative mb-5 aspect-[2/1] max-h-64 w-full shrink-0 overflow-hidden rounded-xl border"
        style={{
          borderColor: "var(--ide-border)",
          backgroundColor: "#161622",
        }}
      >
        <PixelCoderScene
          mode={file.sceneMode}
          accentHex={theme.accentHex}
          secondaryHex={theme.secondaryHex}
          rain={rain}
          speed={speed}
        />
        <button
          type="button"
          role="switch"
          aria-checked={rain}
          aria-label={locale === "id" ? "Aktifkan hujan" : "Toggle rain"}
          onClick={() => setRain((r) => !r)}
          className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-2 rounded-md border px-2 py-1 text-[10px] font-medium backdrop-blur-sm transition hover:opacity-95"
          style={{
            borderColor: "var(--ide-border)",
            backgroundColor: "color-mix(in srgb, var(--ide-panel) 82%, transparent)",
            color: "var(--ide-text-muted)",
          }}
        >
          <CloudRain
            className="h-3 w-3"
            style={{ color: rain ? theme.secondaryHex : "var(--ide-text-muted)" }}
          />
          <span
            className="relative inline-flex h-3.5 w-6 items-center rounded-full transition-colors"
            style={{
              backgroundColor: rain ? theme.accentHex : "var(--ide-border)",
            }}
          >
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full bg-white shadow transition-transform ${
                rain ? "translate-x-3" : "translate-x-0.5"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Contextual Rich Content per File */}
      {file.id === "readme" && (
        <div className="space-y-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-2xl font-bold tracking-tight">
                {PROFILE.name}
              </h2>
              <span
                className="inline-flex items-center gap-1.5 font-mono text-[11px]"
                style={{ color: "var(--ide-text-muted)" }}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Open to Work
              </span>
            </div>
            <p className="mt-1 text-sm font-medium" style={{ color: "var(--syn-type)" }}>
              {PROFILE.role[locale]}
            </p>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "var(--ide-text-muted)" }}
            >
              {PROFILE.summary[locale]}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={PROFILE.cvPath}
              download="CV-Devi-Akbar.pdf"
              className="inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: "var(--ide-accent)" }}
            >
              <Download className="h-3.5 w-3.5" />
              {copy.downloadCv}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition hover:bg-[var(--ide-hover)]"
              style={{ borderColor: "var(--ide-border)" }}
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
              github.com/akbarxleqi
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition hover:bg-[var(--ide-hover)]"
              style={{ borderColor: "var(--ide-border)" }}
            >
              <Mail className="h-3.5 w-3.5" />
              {PROFILE.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {[
              { fileId: "posneta", label: "posneta.kt", desc: "3 Play Store Apps" },
              { fileId: "projects", label: "projects.html", desc: "6 Live Products" },
              { fileId: "career", label: "career.java", desc: "Work History" },
              { fileId: "ai_bot", label: "ai_bot.py", desc: "AI & Straibt Bot" },
            ].map((item) => (
              <button
                key={item.fileId}
                type="button"
                onClick={() => onOpenFile(item.fileId)}
                className="rounded-lg border p-3 text-left transition hover:bg-[var(--ide-hover)]"
                style={{
                  borderColor: "var(--ide-border)",
                  backgroundColor: "var(--ide-card)",
                }}
              >
                <div className="font-mono text-xs font-semibold" style={{ color: "var(--syn-function)" }}>
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs" style={{ color: "var(--ide-text-muted)" }}>
                  {item.desc}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {file.id === "about" && (
        <div className="space-y-4">
          <div
            className="rounded-lg border p-4"
            style={{
              borderColor: "var(--ide-border)",
              backgroundColor: "var(--ide-card)",
            }}
          >
            <h2 className="text-lg font-bold">{PROFILE.name}</h2>
            <p className="mt-1 text-xs" style={{ color: "var(--syn-type)" }}>
              {PROFILE.role[locale]}
            </p>
            <div className="mt-3 space-y-2 text-xs" style={{ color: "var(--ide-text-muted)" }}>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--ide-accent-soft)" }} />
                <span>{PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--ide-accent-soft)" }} />
                <span>
                  {PROFILE.education.institution} — {PROFILE.education.status[locale]}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--ide-accent-soft)" }} />
                <span>{PROFILE.email}</span>
              </div>
            </div>
          </div>

          <p className="text-sm leading-relaxed" style={{ color: "var(--ide-text-muted)" }}>
            {PROFILE.summary[locale]}
          </p>
        </div>
      )}

      {file.id === "skills" && (
        <div className="space-y-3">
          <h2 className="text-base font-bold">
            {locale === "id" ? "Keahlian Teknis" : "Technical Skills"}
          </h2>
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-lg border p-3.5"
              style={{
                borderColor: "var(--ide-border)",
                backgroundColor: "var(--ide-card)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">{group.category[locale]}</h3>
                <span className="font-mono text-[11px]" style={{ color: "var(--syn-type)" }}>
                  {group.version}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ide-text-muted)" }}>
                {group.summary[locale]}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded px-2 py-0.5 font-mono text-[11px]"
                    style={{
                      backgroundColor: "var(--ide-bg)",
                      color: "var(--syn-property)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {file.id === "career" && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" style={{ color: "var(--ide-accent-soft)" }} />
            <h2 className="text-base font-bold">
              {locale === "id" ? "Pengalaman Kerja & Proyek Independen" : "Work Experience & Independent Projects"}
            </h2>
          </div>
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="rounded-lg border p-3.5"
              style={{
                borderColor: "var(--ide-border)",
                backgroundColor: "var(--ide-card)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">{exp.role}</h3>
                <span
                  className="rounded px-2 py-0.5 font-mono text-[11px]"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--ide-accent) 20%, transparent)",
                    color: "var(--ide-accent-soft)",
                  }}
                >
                  {exp.period[locale]}
                </span>
              </div>
              <div className="mt-0.5 text-xs font-medium" style={{ color: "var(--syn-type)" }}>
                {exp.company}
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ide-text-muted)" }}>
                {exp.points[locale].map((pt, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span style={{ color: "var(--ide-accent-soft)" }}>•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {file.id === "ai_bot" && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4" style={{ color: "var(--syn-type)" }} />
            <h2 className="text-base font-bold">
              {locale === "id"
                ? "Bot Otomasi & Integrasi AI API"
                : "Bot Automation & AI API Integration"}
            </h2>
          </div>
          <div
            className="rounded-lg border p-4 space-y-2.5 text-xs leading-relaxed"
            style={{
              borderColor: "var(--ide-border)",
              backgroundColor: "var(--ide-card)",
              color: "var(--ide-text-muted)",
            }}
          >
            <p>
              {locale === "id"
                ? "Membangun bot otomasi kustom (seperti Straibt dengan Binance API), integrasi LLM/AI API, serta skrip utilitas internal dengan arsitektur yang terstruktur dan mudah dipelihara."
                : "Building custom automation bots (such as Straibt powered by the Binance API), LLM/AI API integrations, and internal utility scripts with clean, maintainable architectures."}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1">
              {[
                "Straibt — Binance API Trading Bot",
                "LLM & AI API Integration",
                "Custom Automation & Monitoring Bots",
                "Maintainable Error-Handled Pipelines",
              ].map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-2 rounded border px-2.5 py-2 font-mono text-[11px]"
                  style={{
                    borderColor: "var(--ide-border)",
                    backgroundColor: "var(--ide-bg)",
                    color: "var(--ide-text)",
                  }}
                >
                  <Check className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--syn-type)" }} />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <a
                href="https://straibt.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs font-medium transition hover:bg-[var(--ide-hover)]"
                style={{
                  borderColor: "var(--ide-border)",
                  color: "var(--ide-accent-soft)",
                }}
              >
                <span>straibt.com — Binance Trading Bot</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {(file.id === "posneta" || file.id === "projects") && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4" style={{ color: "var(--ide-accent-soft)" }} />
            <h2 className="text-base font-bold">
              {file.id === "posneta"
                ? locale === "id"
                  ? "Aplikasi Mobile Android (Play Store)"
                  : "Android Mobile Releases (Play Store)"
                : locale === "id"
                  ? "Portofolio Pilihan (Live Production)"
                  : "Featured Portfolio (Live Production)"}
            </h2>
          </div>
          {(file.id === "posneta"
            ? PROJECTS.filter((p) =>
                ["posneta", "goleqi", "tts-remake"].includes(p.id)
              )
            : PROJECTS
          ).map((proj) => (
            <div
              key={proj.id}
              className="rounded-lg border p-3.5"
              style={{
                borderColor: "var(--ide-border)",
                backgroundColor: "var(--ide-card)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold">{proj.name}</h3>
                  <span
                    className="rounded px-2 py-0.5 font-mono text-[10px]"
                    style={{
                      backgroundColor: "var(--ide-bg)",
                      color: "var(--syn-type)",
                    }}
                  >
                    {proj.badge}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                    style={{ color: "var(--ide-accent-soft)" }}
                  >
                    {copy.liveDemo}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  {proj.secondaryUrl && (
                    <a
                      href={proj.secondaryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                      style={{ color: "var(--syn-string)" }}
                    >
                      {proj.secondaryLabel}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--ide-text-muted)" }}>
                {proj.description[locale]}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {proj.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded px-2 py-0.5 font-mono text-[10px]"
                    style={{
                      backgroundColor: "var(--ide-bg)",
                      color: "var(--syn-property)",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {file.id === "theme" && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4" style={{ color: "var(--ide-accent-soft)" }} />
            <h2 className="text-base font-bold">
              {locale === "id" ? "Pilih Tema Warna IDE" : "Select IDE Color Theme"}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {THEME_LIST.map((t) => {
              const active = t.id === themeId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTheme(t.id)}
                  className="rounded-lg border p-3.5 text-left transition hover:bg-[var(--ide-hover)]"
                  style={{
                    borderColor: active ? t.accentHex : "var(--ide-border)",
                    backgroundColor: "var(--ide-card)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{t.name}</span>
                    <span className="flex gap-1">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: t.accentHex }}
                      />
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: t.secondaryHex }}
                      />
                    </span>
                  </div>
                  <p className="mt-1 text-xs" style={{ color: "var(--ide-text-muted)" }}>
                    {t.description[locale]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {file.id === "demo3d" && (
        <div
          className="space-y-3 rounded-lg border p-4"
          style={{
            borderColor: "var(--ide-border)",
            backgroundColor: "var(--ide-card)",
          }}
        >
          <h2 className="text-sm font-bold">
            {locale === "id"
              ? "Kontrol Animasi Pixel Room"
              : "Pixel Room Animation Controls"}
          </h2>
          <p className="text-xs" style={{ color: "var(--ide-text-muted)" }}>
            {locale === "id"
              ? "Atur suasana kamar ngoding: nyalakan hujan di jendela malam atau ubah kecepatan mengetik."
              : "Customize the coding room vibe: toggle night rain outside the window or adjust typing speed."}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rain}
                onChange={(e) => setRain(e.target.checked)}
              />
              <span>{locale === "id" ? "Hujan di Jendela" : "Window Rain"}</span>
            </label>
            <label className="flex items-center gap-2">
              <span>
                {locale === "id" ? "Kecepatan" : "Speed"} ({speed.toFixed(1)}x)
              </span>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.25}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
            </label>
          </div>
        </div>
      )}

      {file.id === "server" && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Server className="h-4 w-4" style={{ color: "var(--syn-type)" }} />
            <h2 className="text-base font-bold">DevOps, Linux VPS & Static Deploy</h2>
          </div>
          <div
            className="rounded-lg border p-4 text-xs leading-relaxed space-y-2"
            style={{
              borderColor: "var(--ide-border)",
              backgroundColor: "var(--ide-card)",
              color: "var(--ide-text-muted)",
            }}
          >
            <p>
              {locale === "id"
                ? "Berpengalaman mengelola server produksi Linux VPS, konfigurasi domain & SSL, web server, serta otomasi deployment untuk aplikasi web dan API."
                : "Experienced in managing production Linux VPS servers, domains & SSL certificates, web server setup, and deployment pipelines for web apps and APIs."}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                "Vercel Ready",
                "GitHub Pages Ready",
                "Firebase Hosting Ready",
                "Linux VPS + Nginx",
                "SSL / TLS",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded px-2 py-0.5 font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--ide-bg)",
                    color: "var(--syn-string)",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {file.id === "package" && (
        <div className="space-y-3">
          <h2 className="text-base font-bold">
            {locale === "id" ? "Kontak & Tautan Resmi" : "Contact & Official Links"}
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3 rounded-lg border p-3.5 transition hover:bg-[var(--ide-hover)]"
              style={{
                borderColor: "var(--ide-border)",
                backgroundColor: "var(--ide-card)",
              }}
            >
              <Mail className="h-4 w-4 shrink-0" style={{ color: "var(--ide-accent-soft)" }} />
              <div className="min-w-0">
                <div className="text-xs font-semibold">Email</div>
                <div className="truncate font-mono text-[11px]" style={{ color: "var(--ide-text-muted)" }}>
                  {PROFILE.email}
                </div>
              </div>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg border p-3.5 transition hover:bg-[var(--ide-hover)]"
              style={{
                borderColor: "var(--ide-border)",
                backgroundColor: "var(--ide-card)",
              }}
            >
              <svg className="h-4 w-4 shrink-0" style={{ color: "var(--ide-accent-soft)" }} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
              <div className="min-w-0">
                <div className="text-xs font-semibold">GitHub</div>
                <div className="truncate font-mono text-[11px]" style={{ color: "var(--ide-text-muted)" }}>
                  github.com/akbarxleqi
                </div>
              </div>
            </a>
          </div>
          <a
            href={PROFILE.cvPath}
            download="CV-Devi-Akbar.pdf"
            className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--ide-accent)" }}
          >
            <Download className="h-4 w-4" />
            {copy.downloadCv}
          </a>
        </div>
      )}
    </div>
  );
}
