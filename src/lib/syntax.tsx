import React from "react";
import type { CodeLanguage } from "@/types/ide";

const KEYWORDS_BY_LANG: Partial<Record<CodeLanguage, Set<string>>> = {
  typescript: new Set([
    "export",
    "import",
    "from",
    "interface",
    "const",
    "let",
    "type",
    "return",
    "function",
    "async",
    "await",
    "new",
    "true",
    "false",
  ]),
  javascript: new Set([
    "export",
    "import",
    "from",
    "const",
    "let",
    "var",
    "function",
    "return",
    "new",
    "true",
    "false",
  ]),
  dart: new Set([
    "class",
    "static",
    "const",
    "void",
    "final",
    "return",
    "import",
    "true",
    "false",
  ]),
  java: new Set([
    "import",
    "public",
    "class",
    "record",
    "static",
    "return",
    "new",
    "private",
    "final",
    "void",
  ]),
  python: new Set([
    "from",
    "import",
    "class",
    "def",
    "return",
    "if",
    "else",
    "for",
    "in",
    "True",
    "False",
    "None",
  ]),
  kotlin: new Set([
    "package",
    "data",
    "class",
    "object",
    "val",
    "var",
    "fun",
    "null",
    "listOf",
  ]),
  bash: new Set([
    "set",
    "echo",
    "for",
    "in",
    "do",
    "done",
    "if",
    "then",
    "fi",
  ]),
};

const TYPES_SET = new Set([
  "string",
  "number",
  "boolean",
  "String",
  "List",
  "Role",
  "DeveloperProfile",
  "SkillMatrix",
  "CareerHistory",
  "AutomationAgent",
  "AndroidRelease",
  "MobileShowcase",
  "THREE",
  "TorusKnotGeometry",
  "MeshStandardMaterial",
  "Mesh",
  "dict",
  "list",
  "str",
]);

function highlightGenericLine(line: string, lang: CodeLanguage): React.ReactNode[] {
  const trimmed = line.trim();

  // Full-line comments
  if (
    (lang !== "markdown" &&
      (trimmed.startsWith("//") ||
        trimmed.startsWith("/*") ||
        trimmed.startsWith("*") ||
        trimmed.startsWith("<!--"))) ||
    ((lang === "python" || lang === "bash") && trimmed.startsWith("#"))
  ) {
    return [
      <span key="c" style={{ color: "var(--syn-comment)" }}>
        {line}
      </span>,
    ];
  }

  // Markdown styling
  if (lang === "markdown") {
    if (trimmed.startsWith("#")) {
      return [
        <span key="h" style={{ color: "var(--syn-keyword)", fontWeight: 700 }}>
          {line}
        </span>,
      ];
    }
    if (trimmed.startsWith(">")) {
      return [
        <span key="q" style={{ color: "var(--syn-type)" }}>
          {line}
        </span>,
      ];
    }
    if (trimmed.startsWith("```")) {
      return [
        <span key="f" style={{ color: "var(--syn-comment)" }}>
          {line}
        </span>,
      ];
    }
    if (trimmed.startsWith("- ") || trimmed.startsWith("$ ")) {
      return [
        <span key="l" style={{ color: "var(--syn-property)" }}>
          {line}
        </span>,
      ];
    }
  }

  // JSON key-value highlighting
  if (lang === "json") {
    const jsonMatch = line.match(/^(\s*)("[^"]+")(\s*:\s*)(.*)$/);
    if (jsonMatch) {
      const [, indent, key, colon, rest] = jsonMatch;
      return [
        <span key="i">{indent}</span>,
        <span key="k" style={{ color: "var(--syn-property)" }}>
          {key}
        </span>,
        <span key="col">{colon}</span>,
        <span
          key="v"
          style={{
            color: rest.trim().startsWith('"')
              ? "var(--syn-string)"
              : "var(--syn-text)",
          }}
        >
          {rest}
        </span>,
      ];
    }
  }

  // HTML tag highlighting
  if (lang === "html") {
    const parts = line.split(/(<\/?[a-zA-Z0-9-]+|\/?>|"[^"]*")/g);
    return parts.map((part, idx) => {
      if (part.startsWith("<") || part === ">" || part === "/>") {
        return (
          <span key={idx} style={{ color: "var(--syn-keyword)" }}>
            {part}
          </span>
        );
      }
      if (part.startsWith('"') && part.endsWith('"')) {
        return (
          <span key={idx} style={{ color: "var(--syn-string)" }}>
            {part}
          </span>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  }

  // CSS property / value highlighting
  if (lang === "css") {
    const cssMatch = line.match(/^(\s*)([a-zA-Z-]+)(\s*:\s*)(.+)(;?)$/);
    if (cssMatch) {
      const [, indent, prop, colon, val, semi] = cssMatch;
      return [
        <span key="i">{indent}</span>,
        <span key="p" style={{ color: "var(--syn-property)" }}>
          {prop}
        </span>,
        <span key="c">{colon}</span>,
        <span key="v" style={{ color: "var(--syn-string)" }}>
          {val}
        </span>,
        <span key="s">{semi}</span>,
      ];
    }
  }

  // Tokenize strings, decorators, numbers, identifiers
  const keywords = KEYWORDS_BY_LANG[lang] ?? new Set<string>();
  const regex = /(""".*?"""|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@[a-zA-Z_]\w*|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_]\w*\b)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<span key={k++}>{line.slice(lastIndex, match.index)}</span>);
    }
    const token = match[0];
    if (token.startsWith('"') || token.startsWith("'")) {
      nodes.push(
        <span key={k++} style={{ color: "var(--syn-string)" }}>
          {token}
        </span>
      );
    } else if (token.startsWith("@")) {
      nodes.push(
        <span key={k++} style={{ color: "var(--syn-control)" }}>
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      nodes.push(
        <span key={k++} style={{ color: "var(--syn-number)" }}>
          {token}
        </span>
      );
    } else if (keywords.has(token)) {
      nodes.push(
        <span key={k++} style={{ color: "var(--syn-keyword)" }}>
          {token}
        </span>
      );
    } else if (TYPES_SET.has(token)) {
      nodes.push(
        <span key={k++} style={{ color: "var(--syn-type)" }}>
          {token}
        </span>
      );
    } else if (line[match.index + token.length] === "(") {
      nodes.push(
        <span key={k++} style={{ color: "var(--syn-function)" }}>
          {token}
        </span>
      );
    } else {
      nodes.push(<span key={k++}>{token}</span>);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(<span key={k++}>{line.slice(lastIndex)}</span>);
  }

  return nodes;
}

export function renderHighlightedLine(
  line: string,
  lang: CodeLanguage
): React.ReactNode {
  if (!line) return "\u00A0";
  return highlightGenericLine(line, lang);
}
