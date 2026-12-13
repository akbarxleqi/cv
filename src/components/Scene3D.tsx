"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import type { SceneMode } from "@/types/ide";

interface Scene3DProps {
  mode: SceneMode;
  accentHex: string;
  secondaryHex: string;
  wireframe?: boolean;
  speed?: number;
  className?: string;
}

function disposeGroup(group: THREE.Group) {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });
}

function buildModeMesh(
  mode: SceneMode,
  accentColor: THREE.Color,
  secondaryColor: THREE.Color,
  wireframe: boolean
): THREE.Group {
  const root = new THREE.Group();

  const primaryMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    metalness: 0.45,
    roughness: 0.22,
    wireframe,
  });

  const secondaryMat = new THREE.MeshStandardMaterial({
    color: secondaryColor,
    metalness: 0.35,
    roughness: 0.3,
    wireframe,
  });

  const wireMat = new THREE.MeshBasicMaterial({
    color: secondaryColor,
    wireframe: true,
    transparent: true,
    opacity: 0.38,
  });

  switch (mode) {
    case "mobile": {
      // Sleek 3D Android Smartphone silhouette
      const bodyGeo = new THREE.BoxGeometry(1.15, 2.15, 0.14);
      const body = new THREE.Mesh(bodyGeo, primaryMat);
      root.add(body);

      const screenGeo = new THREE.PlaneGeometry(0.98, 1.85);
      const screenMat = new THREE.MeshStandardMaterial({
        color: secondaryColor,
        emissive: secondaryColor,
        emissiveIntensity: 0.25,
        metalness: 0.2,
        roughness: 0.15,
        wireframe,
      });
      const screen = new THREE.Mesh(screenGeo, screenMat);
      screen.position.z = 0.075;
      root.add(screen);

      const ringGeo = new THREE.TorusGeometry(1.55, 0.025, 16, 64);
      const ring = new THREE.Mesh(ringGeo, wireMat);
      ring.rotation.x = Math.PI / 2.6;
      root.add(ring);
      break;
    }

    case "server": {
      // Stacked Linux VPS server rack blades with glowing LEDs
      for (let i = -1; i <= 1; i++) {
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(2.1, 0.42, 1.25),
          primaryMat
        );
        blade.position.y = i * 0.62;
        root.add(blade);

        const led = new THREE.Mesh(
          new THREE.SphereGeometry(0.06, 12, 12),
          new THREE.MeshBasicMaterial({ color: secondaryColor })
        );
        led.position.set(0.75, i * 0.62, 0.65);
        root.add(led);

        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.9, 0.06, 0.05),
          secondaryMat
        );
        bar.position.set(-0.35, i * 0.62, 0.64);
        root.add(bar);
      }
      break;
    }

    case "neural": {
      // 3D Neural Network particle graph
      const nodes: THREE.Vector3[] = [];
      const nodeGeo = new THREE.SphereGeometry(0.085, 14, 14);
      for (let i = 0; i < 18; i++) {
        const phi = Math.acos(-1 + (2 * i) / 18);
        const theta = Math.sqrt(18 * Math.PI) * phi;
        const r = 1.25 + (i % 3) * 0.16;
        const pos = new THREE.Vector3(
          r * Math.cos(theta) * Math.sin(phi),
          r * Math.sin(theta) * Math.sin(phi),
          r * Math.cos(phi)
        );
        nodes.push(pos);
        const sphere = new THREE.Mesh(
          nodeGeo,
          i % 2 === 0 ? primaryMat : secondaryMat
        );
        sphere.position.copy(pos);
        root.add(sphere);
      }

      const linePoints: number[] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (nodes[i].distanceTo(nodes[j]) < 1.35) {
            linePoints.push(
              nodes[i].x,
              nodes[i].y,
              nodes[i].z,
              nodes[j].x,
              nodes[j].y,
              nodes[j].z
            );
          }
        }
      }
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(linePoints, 3)
      );
      const lineMat = new THREE.LineBasicMaterial({
        color: secondaryColor,
        transparent: true,
        opacity: 0.45,
      });
      root.add(new THREE.LineSegments(lineGeo, lineMat));
      break;
    }

    case "career": {
      // Stepped ascending 3D career monoliths
      const heights = [0.85, 1.4, 2.0];
      heights.forEach((h, idx) => {
        const pillar = new THREE.Mesh(
          new THREE.BoxGeometry(0.55, h, 0.55),
          idx === 2 ? secondaryMat : primaryMat
        );
        pillar.position.set((idx - 1) * 0.8, h / 2 - 0.9, 0);
        root.add(pillar);
      });
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.1, 1.0),
        wireMat
      );
      base.position.y = -0.96;
      root.add(base);
      break;
    }

    case "flutter": {
      // Interlocking geometric rings (cross-platform vibe)
      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.1, 0.16, 20, 64),
        primaryMat
      );
      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.1, 0.12, 20, 64),
        secondaryMat
      );
      ring2.rotation.x = Math.PI / 2;
      ring2.rotation.y = Math.PI / 4;
      root.add(ring1, ring2);
      break;
    }

    case "web": {
      // Wireframe cyber globe
      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(1.25, 22, 16),
        wireMat
      );
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.62, 1),
        primaryMat
      );
      root.add(globe, core);
      break;
    }

    case "theme":
    case "playground": {
      // Chromatic Torus Knot
      const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.88, 0.28, 128, 22),
        primaryMat
      );
      root.add(knot);
      break;
    }

    case "profile": {
      // Faceted dodecahedron + orbiting satellite
      const core = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.05, 0),
        primaryMat
      );
      const cage = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.38, 0),
        wireMat
      );
      root.add(core, cage);
      break;
    }

    case "contact": {
      // Nested glowing cubes
      const outer = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.65, 1.65), wireMat);
      const inner = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.88, 0),
        secondaryMat
      );
      root.add(outer, inner);
      break;
    }

    case "orbit":
    default: {
      // Default Welcome: Icosahedron core + dual orbital rings
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.95, 1),
        primaryMat
      );
      const ringA = new THREE.Mesh(
        new THREE.TorusGeometry(1.45, 0.03, 16, 72),
        secondaryMat
      );
      ringA.rotation.x = Math.PI / 3;
      const ringB = new THREE.Mesh(
        new THREE.TorusGeometry(1.7, 0.02, 16, 72),
        wireMat
      );
      ringB.rotation.y = Math.PI / 3;
      ringB.rotation.x = -Math.PI / 4;
      root.add(core, ringA, ringB);
      break;
    }
  }

  return root;
}

export function Scene3D({
  mode,
  accentHex,
  secondaryHex,
  wireframe = false,
  speed = 1,
  className = "",
}: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef(speed);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 4.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const accentColor = new THREE.Color(accentHex);
    const secondaryColor = new THREE.Color(secondaryHex);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(accentColor, 2.2, 14);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(secondaryColor, 1.6, 12);
    fillLight.position.set(3, -3, 2);
    scene.add(fillLight);

    // Subtle floating starfield
    const starCount = 90;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 9;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1.5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: secondaryColor,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Build contextual 3D subject
    const subjectGroup = buildModeMesh(
      mode,
      accentColor,
      secondaryColor,
      wireframe
    );
    scene.add(subjectGroup);

    // Responsive sizing
    const resize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Pointer parallax
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    container.addEventListener("pointermove", handlePointerMove);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const motionScale = prefersReduced ? 0.15 : speedRef.current;

      subjectGroup.rotation.y += dt * 0.55 * motionScale;
      subjectGroup.rotation.x +=
        (pointer.y * 0.45 - subjectGroup.rotation.x) * 0.05;
      subjectGroup.rotation.z +=
        (-pointer.x * 0.25 - subjectGroup.rotation.z) * 0.04;

      stars.rotation.y -= dt * 0.04 * motionScale;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      disposeGroup(subjectGroup);
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, accentHex, secondaryHex, wireframe]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      aria-label={`Interactive 3D visualization for ${mode}`}
    />
  );
}
