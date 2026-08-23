'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

const LAYER_SIZES = [4, 6, 6, 3];
const PULSE_DURATION_MS = 3200;
const SPAWN_INTERVAL_MS = 520;
const NODE_RADIUS = 12;
const PURPLE = '147, 51, 234';
const ORANGE = '249, 115, 22';

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

type Node = { x: number; y: number; color: string; sizeFactor: number };
type Edge = { from: Node; to: Node; weight: number; curve: number };
type Pulse = {
  from: Node;
  to: Node;
  curve: number;
  start: number;
  duration: number;
  color: string;
};

function controlPoint(from: Node, to: Node, curve: number) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  return {
    x: mx + (-dy / length) * curve * length,
    y: my + (dx / length) * curve * length,
  };
}

function quadPoint(
  p0: { x: number; y: number },
  pc: { x: number; y: number },
  p1: { x: number; y: number },
  t: number,
) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * pc.x + t * t * p1.x,
    y: mt * mt * p0.y + 2 * mt * t * pc.y + t * t * p1.y,
  };
}

export default function NeuralNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !container || !ctx) return;

    const isDark = resolvedTheme === 'dark';
    const lineAlpha = isDark ? 0.18 : 0.13;
    const nodeAlpha = isDark ? 0.6 : 0.42;
    const pulseAlpha = isDark ? 0.95 : 0.85;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width = 0;
    let height = 0;
    let layers: Node[][] = [];
    let edges: Edge[] = [];
    let pulses: Pulse[] = [];
    let animationFrame = 0;
    let lastFrameTime = 0;
    let spawnTimer = 0;

    function layout() {
      const rect = container!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const paddingX = width * 0.06;
      const paddingY = height * 0.14;
      const usableWidth = width - paddingX * 2;
      const usableHeight = height - paddingY * 2;

      layers = LAYER_SIZES.map((count, layerIndex) => {
        const x =
          paddingX + (usableWidth * layerIndex) / (LAYER_SIZES.length - 1);
        const spacing = count > 1 ? usableHeight / (count - 1) : usableHeight;
        const yJitter = spacing * 0.38;
        const xJitter = usableWidth * 0.1;
        return Array.from({ length: count }, (_, i) => {
          const baseY = count === 1 ? height / 2 : paddingY + spacing * i;
          return {
            x: x + (Math.random() - 0.5) * 2 * xJitter,
            y: baseY + (Math.random() - 0.5) * 2 * yJitter,
            color: Math.random() > 0.5 ? PURPLE : ORANGE,
            sizeFactor: 0.7 + Math.random() * 0.6,
          };
        });
      });

      edges = [];
      for (let l = 0; l < layers.length - 1; l++) {
        for (const from of layers[l]) {
          for (const to of layers[l + 1]) {
            edges.push({
              from,
              to,
              weight: Math.random() * 2 - 1,
              curve: (Math.random() - 0.5) * 0.55,
            });
          }
        }
      }
    }

    function spawnPulse(now: number) {
      if (edges.length === 0) return;
      const edge = edges[Math.floor(Math.random() * edges.length)];
      pulses.push({
        from: edge.from,
        to: edge.to,
        curve: edge.curve,
        start: now,
        duration: PULSE_DURATION_MS * (0.8 + Math.random() * 0.5),
        color: Math.random() > 0.5 ? PURPLE : ORANGE,
      });
    }

    function draw(now: number) {
      ctx!.clearRect(0, 0, width, height);

      ctx!.lineWidth = 1;
      for (const edge of edges) {
        const color = edge.weight >= 0 ? PURPLE : ORANGE;
        const cp = controlPoint(edge.from, edge.to, edge.curve);
        ctx!.strokeStyle = `rgba(${color}, ${lineAlpha * Math.abs(edge.weight)})`;
        ctx!.beginPath();
        ctx!.moveTo(edge.from.x, edge.from.y);
        ctx!.quadraticCurveTo(cp.x, cp.y, edge.to.x, edge.to.y);
        ctx!.stroke();
      }

      pulses = pulses.filter(p => now - p.start < p.duration);
      for (const p of pulses) {
        const rawT = Math.min((now - p.start) / p.duration, 1);
        const t = easeInOutCubic(rawT);
        const cp = controlPoint(p.from, p.to, p.curve);
        const { x, y } = quadPoint(p.from, cp, p.to, t);
        const fade =
          rawT < 0.12 ? rawT / 0.12 : rawT > 0.85 ? (1 - rawT) / 0.15 : 1;
        ctx!.beginPath();
        ctx!.arc(x, y, 3.6, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${p.color}, ${pulseAlpha * fade})`;
        ctx!.shadowColor = `rgba(${p.color}, ${0.85 * fade})`;
        ctx!.shadowBlur = 12;
        ctx!.fill();
      }
      ctx!.shadowBlur = 0;

      for (const layer of layers) {
        for (const node of layer) {
          const breathe =
            1 + Math.sin(now / 1600 + node.x * 0.015 + node.y * 0.015) * 0.1;
          const radius = NODE_RADIUS * node.sizeFactor * breathe;

          ctx!.shadowColor = `rgba(${node.color}, 0.55)`;
          ctx!.shadowBlur = 14;
          ctx!.beginPath();
          ctx!.arc(node.x, node.y, radius, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(${node.color}, ${nodeAlpha})`;
          ctx!.fill();
          ctx!.shadowBlur = 0;

          ctx!.beginPath();
          ctx!.arc(node.x, node.y, radius, 0, Math.PI * 2);
          ctx!.lineWidth = 1.25;
          ctx!.strokeStyle = `rgba(${node.color === PURPLE ? ORANGE : PURPLE}, ${nodeAlpha * 0.7})`;
          ctx!.stroke();
        }
      }
    }

    layout();
    draw(performance.now());

    if (prefersReducedMotion) {
      const onResize = () => {
        layout();
        draw(performance.now());
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    function loop(now: number) {
      if (now - lastFrameTime > 1000 / 60) {
        lastFrameTime = now;
        if (now - spawnTimer > SPAWN_INTERVAL_MS) {
          spawnTimer = now;
          spawnPulse(now);
        }
        draw(now);
      }
      animationFrame = requestAnimationFrame(loop);
    }

    function handleVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
      } else {
        lastFrameTime = 0;
        animationFrame = requestAnimationFrame(loop);
      }
    }

    animationFrame = requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', handleVisibility);

    const resizeObserver = new ResizeObserver(() => layout());
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationFrame);
      document.removeEventListener('visibilitychange', handleVisibility);
      resizeObserver.disconnect();
    };
  }, [resolvedTheme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden md:block"
    >
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 38%, rgba(0,0,0,0.9) 62%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 38%, rgba(0,0,0,0.9) 62%, black 100%)',
        }}
      >
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>

      <div className="absolute top-[6%] right-[5%] font-mono text-sm md:text-base font-medium text-purple-600/60 dark:text-purple-300/55 tracking-tight">
        σ(z) = 1 / (1 + e<sup>-z</sup>)
      </div>
      <div className="absolute top-[17%] right-[5%] font-mono text-sm md:text-base font-medium text-orange-600/60 dark:text-orange-300/55 tracking-tight">
        ReLU(x) = max(0, x)
      </div>
      <div className="absolute bottom-[6%] right-[5%] font-mono text-sm md:text-base font-medium text-purple-600/60 dark:text-purple-300/55 tracking-tight">
        z = Σ wᵢxᵢ + b
      </div>
    </div>
  );
}
