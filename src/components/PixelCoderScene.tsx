"use client";

import React, { useEffect, useRef } from "react";
import type { SceneMode } from "@/types/ide";

interface PixelCoderSceneProps {
  mode: SceneMode;
  accentHex: string;
  secondaryHex: string;
  rain?: boolean;
  speed?: number;
  className?: string;
}

// Virtual pixel-art resolution (2:1 aspect, crisp integer pixels)
const W = 160;
const H = 80;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return [0, 122, 204];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(hex: string, alpha: number) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

export function PixelCoderScene({
  mode,
  accentHex,
  secondaryHex,
  rain = false,
  speed = 1,
  className = "",
}: PixelCoderSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const speedRef = useRef(speed);
  const rainRef = useRef(rain);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    rainRef.current = rain;
  }, [rain]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stars = [
      { x: 14, y: 11, phase: 0.2 },
      { x: 22, y: 9, phase: 1.5 },
      { x: 32, y: 14, phase: 2.8 },
      { x: 18, y: 20, phase: 4.1 },
      { x: 29, y: 22, phase: 0.9 },
      { x: 38, y: 11, phase: 3.3 },
      { x: 13, y: 26, phase: 5.0 },
    ];

    const drops = Array.from({ length: 14 }, (_, i) => ({
      x: 11 + ((i * 7) % 30),
      y: 8 + ((i * 11) % 26),
      len: 2 + (i % 2),
      spd: 0.35 + (i % 3) * 0.15,
    }));

    const px = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
    };

    let rafId = 0;
    let tick = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      rafId = requestAnimationFrame(drawFrame);

      const elapsed = now - lastTime;
      const stepMs = prefersReduced ? 220 : Math.max(45, 95 / speedRef.current);
      if (elapsed < stepMs) return;
      lastTime = now;
      tick += 1;

      ctx.imageSmoothingEnabled = false;

      // 1. COZY BEDROOM WALL BACKGROUND
      px(0, 0, W, H, "#151521");
      for (let x = 0; x < W; x += 8) {
        px(x, 0, 1, 60, "#191928");
      }
      // Subtle ambient LED strip along upper wall behind coder
      px(52, 16, 100, 1, accentHex);
      px(52, 17, 100, 2, rgba(accentHex, 0.22));
      px(52, 19, 100, 3, rgba(accentHex, 0.08));

      // 2. NIGHT WINDOW (Back-Left Wall)
      px(8, 6, 36, 33, "#2a273d");
      px(9, 7, 34, 31, "#0b1021");
      px(9, 30, 34, 8, "#131c38");
      px(9, 34, 34, 4, "#1c264a");
      // Crescent moon
      px(33, 11, 5, 5, "#f5e6a8");
      px(35, 10, 4, 4, "#0b1021");
      // Twinkling stars
      stars.forEach((s) => {
        const bright = Math.sin(tick * 0.25 + s.phase) > 0.1;
        px(s.x, s.y, 1, 1, bright ? "#e2e8f0" : "#475569");
      });
      // Distant city silhouette
      px(10, 32, 5, 6, "#0d1224");
      px(16, 29, 6, 9, "#0d1224");
      px(18, 31, 1, 1, "#facc15");
      px(20, 33, 1, 1, "#facc15");
      px(24, 31, 5, 7, "#0d1224");
      px(31, 33, 6, 5, "#0d1224");
      px(38, 30, 4, 8, "#0d1224");

      // Optional Rain
      if (rainRef.current) {
        drops.forEach((d) => {
          const ry = 8 + ((d.y + tick * d.spd * 3) % 28);
          px(d.x, ry, 1, d.len, "#7dd3fc");
        });
      }

      // Window crossbars, curtains & sill
      px(25, 7, 2, 31, "#2a273d");
      px(9, 22, 34, 2, "#2a273d");
      px(8, 6, 3, 32, "#221e35");
      px(41, 6, 3, 32, "#221e35");
      px(6, 38, 40, 3, "#383450");

      // Cozy Bed Corner behind left side
      px(0, 47, 34, 15, "#2a243e");
      px(0, 45, 34, 3, "#3b3356");
      px(3, 42, 12, 4, "#cbd5e1");
      px(3, 44, 12, 2, "#94a3b8");

      // 3. BACK-RIGHT WALL SHELF, BOOKS, PLANT & POSTER
      px(106, 15, 44, 2, "#5c4033");
      px(106, 17, 44, 1, "#3b2820");
      // Books
      px(110, 9, 3, 6, "#ef4444");
      px(113, 10, 3, 5, "#3b82f6");
      px(116, 8, 3, 7, "#10b981");
      px(119, 11, 3, 4, "#f59e0b");
      // Potted plant
      px(138, 12, 6, 3, "#b45309");
      px(139, 10, 4, 2, "#22c55e");
      px(137, 9, 2, 2, "#16a34a");
      px(143, 9, 2, 2, "#4ade80");
      px(140, 8, 2, 2, "#4ade80");

      // Wall poster behind center-left
      px(54, 5, 16, 10, "#2a273d");
      px(55, 6, 14, 8, "#10131e");
      px(57, 8, 5, 1, accentHex);
      px(57, 10, 9, 1, secondaryHex);
      px(57, 12, 6, 1, "#94a3b8");

      // 4. FRONT-FACING DEVELOPER SITTING AT DESK (Facing Camera!)
      const breath = tick % 14 < 7 ? 0 : 1;
      const typeLeft = tick % 2 === 0 ? 0 : 1;
      const typeRight = tick % 2 === 1 ? 0 : 1;
      const blink = tick % 30 === 0;

      // Ergonomic High-Back Gaming/Office Chair (centered behind coder)
      px(64, 24, 32, 34, "#1e2230");
      px(66, 22, 28, 3, "#1e2230");
      px(67, 25, 26, 28, "#272c3d");
      px(70, 24, 20, 4, "#31374c"); // Headrest cushion
      // Chair side bolsters
      px(64, 28, 3, 24, "#151822");
      px(93, 28, 3, 24, "#151822");

      // Soft screen glow casting upward on coder's shirt & face
      px(63, 28, 34, 28, rgba(accentHex, 0.08));

      // Torso — BLACK SHIRT (baju hitam!) facing forward
      px(65, 41 + breath, 30, 19, "#111116");
      px(68, 40 + breath, 24, 2, "#111116");
      // Shoulder & chest subtle folds so black shirt has crisp pixel depth
      px(66, 42 + breath, 3, 16, "#1b1b24");
      px(91, 42 + breath, 3, 16, "#1b1b24");
      px(73, 44 + breath, 14, 14, "#16161f");
      // Collar (crew neck)
      px(76, 40 + breath, 8, 2, "#242432");
      // Subtle cyan/accent glow on chest from laptop screen
      px(74, 48 + breath, 12, 8, rgba(accentHex, 0.14));

      // Neck
      px(77, 37 + breath, 6, 4, "#d9a077");
      px(77, 37 + breath, 6, 1, "#c48a62"); // Chin shadow

      // Head (Front-Facing Portrait!)
      // Ears
      px(70, 29 + breath, 2, 4, "#d9a077");
      px(88, 29 + breath, 2, 4, "#d9a077");
      // Face shape
      px(72, 24 + breath, 16, 14, "#f1c29b");
      px(73, 37 + breath, 14, 1, "#e5b28a");
      // Cheek / side shading
      px(72, 31 + breath, 2, 6, "#e5b28a");
      px(86, 31 + breath, 2, 6, "#e5b28a");

      // Neat Dark Hair (front view)
      px(71, 20 + breath, 18, 5, "#14141c");
      px(73, 19 + breath, 14, 2, "#1c1c28"); // Top volume highlight
      px(70, 23 + breath, 3, 6, "#14141c"); // Left temple hair
      px(87, 23 + breath, 3, 6, "#14141c"); // Right temple hair
      // Textured bangs/fringe
      px(73, 24 + breath, 4, 2, "#14141c");
      px(79, 24 + breath, 5, 2, "#14141c");
      px(85, 24 + breath, 2, 2, "#14141c");

      // GLASSES (kacamata!) — BOTH lenses clearly visible facing forward!
      // Frame outer & bridge
      px(72, 28 + breath, 7, 5, "#0f172a"); // Left frame
      px(81, 28 + breath, 7, 5, "#0f172a"); // Right frame
      px(79, 29 + breath, 2, 1, "#0f172a"); // Nose bridge
      px(71, 29 + breath, 1, 1, "#0f172a"); // Left arm
      px(88, 29 + breath, 1, 1, "#0f172a"); // Right arm

      // Lenses with subtle animated monitor code reflection!
      const lensBg = blink
        ? "#e5b28a"
        : tick % 12 < 6
          ? "#bae6fd"
          : "#93c5fd";
      px(73, 29 + breath, 5, 3, lensBg);
      px(82, 29 + breath, 5, 3, lensBg);

      if (!blink) {
        // Dark pupils focused slightly downward on screen
        px(75, 30 + breath, 2, 2, "#1e293b");
        px(83, 30 + breath, 2, 2, "#1e293b");
        // Crisp white screen-glint pixel on both lenses
        px(73, 29 + breath, 1, 1, "#ffffff");
        px(82, 29 + breath, 1, 1, "#ffffff");
        // Subtle theme reflection line moving across glasses
        if (tick % 8 < 4) {
          px(76, 29 + breath, 2, 1, secondaryHex);
          px(85, 29 + breath, 2, 1, secondaryHex);
        }
      } else {
        // Blink eyelid line
        px(73, 30 + breath, 5, 1, "#334155");
        px(82, 30 + breath, 5, 1, "#334155");
      }

      // Subtle focused smile / mouth
      px(78, 35 + breath, 4, 1, "#c48a62");

      // Forearms & Hands reaching forward onto keyboard (behind laptop lid)
      // Left sleeve & hand
      px(62, 46 + breath, 5, 11, "#111116");
      px(64, 54 + typeLeft, 5, 3, "#f1c29b");
      // Right sleeve & hand
      px(93, 46 + breath, 5, 11, "#111116");
      px(91, 54 + typeRight, 5, 3, "#f1c29b");

      // 5. FOREGROUND WOODEN DESK (Full Width Bottom)
      px(0, 58, W, 22, "#5c3f30");
      px(0, 58, W, 2, "#7d5844"); // Desk front-top edge highlight
      px(0, 60, W, 1, "#452f23");
      // Subtle wood grain lines
      px(8, 66, 24, 1, "#4f3629");
      px(118, 69, 32, 1, "#4f3629");
      px(40, 74, 28, 1, "#4f3629");

      // Desk mat (dark charcoal pad under laptop/keyboard)
      px(44, 60, 72, 14, "#1e212e");
      px(45, 61, 70, 12, "#242838");

      // 6. FOREGROUND LAPTOP (Seen from the back, low so face & glasses stay 100% clear!)
      // Subtle upward screen light cast onto desk mat
      px(58, 58, 44, 3, rgba(accentHex, 0.25));
      // Laptop lid back (sleek dark aluminum)
      px(60, 52, 40, 19, "#2d3344");
      px(61, 53, 38, 17, "#383f54");
      px(61, 53, 38, 1, "#4d5670"); // Top metallic bevel
      // Glowing pixel emblem on laptop back (adapts to theme + mode!)
      const emblemColor =
        mode === "mobile"
          ? "#4ade80"
          : mode === "neural"
            ? "#c084fc"
            : mode === "server"
              ? "#22c55e"
              : secondaryHex;
      px(78, 59, 4, 4, emblemColor);
      px(79, 60, 2, 2, "#ffffff");
      // Laptop base shadow on desk mat
      px(58, 71, 44, 2, "#151822");

      // 7. ANGLED SIDE MONITOR ON RIGHT DESK (Shows live scrolling VS Code lines!)
      // Stand
      px(131, 58, 5, 4, "#334155");
      px(127, 61, 13, 2, "#475569");
      // Screen bezel
      px(118, 36, 30, 22, "#272b3a");
      px(119, 37, 28, 20, "#0d1117");
      // Mini sidebar
      px(119, 37, 5, 20, "#161b22");
      px(120, 39, 3, 1, accentHex);
      px(120, 42, 3, 1, "#64748b");
      px(120, 45, 3, 1, secondaryHex);
      // Animated scrolling code lines on side monitor
      const scrollOffset = Math.floor(tick / 3) % 6;
      const codeColors = [accentHex, secondaryHex, "#f59e0b", "#c084fc", "#e2e8f0"];
      for (let i = 0; i < 7; i++) {
        const y = 39 + i * 2;
        const len = 5 + ((i * 5 + scrollOffset * 3) % 13);
        const indent = i % 3 === 0 ? 0 : 2;
        const col = codeColors[(i + scrollOffset) % codeColors.length];
        px(126 + indent, y, Math.min(len, 19 - indent), 1, col);
      }
      if (tick % 4 < 2) {
        px(134, 53, 2, 1, "#ffffff");
      }

      // 8. STEAMING COFFEE MUG (Left Desk) & WARM DESK LAMP (Far Left Edge)
      // Coffee mug
      px(30, 56, 7, 7, "#e2e8f0");
      px(37, 58, 2, 3, "#cbd5e1");
      px(31, 56, 5, 1, "#78350f");
      px(30, 62, 7, 1, "#94a3b8");
      // Rising steam
      const steamPhase = tick % 8;
      if (steamPhase < 6) {
        px(32 + (steamPhase % 2), 54 - Math.floor(steamPhase / 2), 1, 1, "rgba(226,232,240,0.7)");
      }
      if ((steamPhase + 4) % 8 < 6) {
        const s2 = (steamPhase + 4) % 8;
        px(35 - (s2 % 2), 54 - Math.floor(s2 / 2), 1, 1, "rgba(226,232,240,0.45)");
      }

      // Cozy Desk Lamp (Far Left)
      px(10, 60, 8, 2, "#334155");
      px(13, 47, 2, 13, "#475569");
      px(11, 44, 7, 4, "#f59e0b");
      px(12, 48, 5, 1, "#fde68a");
      // Warm glow cone on left desk
      px(8, 49, 14, 11, "rgba(251, 191, 36, 0.08)");
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [mode, accentHex, secondaryHex]);

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      className={`h-full w-full object-cover ${className}`}
      style={{ imageRendering: "pixelated" }}
      aria-label="Pixel art animation of Devi Akbar facing forward at his bedroom desk wearing a black shirt and glasses while coding"
    />
  );
}
