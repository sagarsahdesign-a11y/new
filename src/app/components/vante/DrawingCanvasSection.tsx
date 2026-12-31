import { useCallback, useEffect, useRef, useState } from "react";
import {
  Circle,
  Download,
  Eraser,
  Grid,
  Minus,
  Pen,
  Redo2,
  Square,
  Trash2,
  Undo2,
} from "lucide-react";

type ToolType = "pen" | "eraser" | "line" | "rect" | "circle";

const STORAGE_KEY = "sagar-drawing-canvas-v1";
const PRESET_COLORS = [
  "#141416",
  "#f4f1ea",
  "#FF5A36",
  "#2B8BF2",
  "#12B886",
  "#F5B700",
];

export function DrawingCanvasSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const startPtRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastPtRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const snapshotRef = useRef<ImageData | null>(null);

  const [tool, setTool] = useState<ToolType>("pen");
  const [strokeColor, setStrokeColor] = useState<string>("#FF5A36");
  const [strokeWidth, setStrokeWidth] = useState<number>(4);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const getCtx = () => canvasRef.current?.getContext("2d") ?? null;

  const pushHistory = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL("image/png");
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        const next = [...sliced, dataUrl].slice(-30);
        setHistoryIndex(next.length - 1);
        return next;
      });
      window.localStorage.setItem(STORAGE_KEY, dataUrl);
    } catch {
      // ignore storage errors
    }
  }, [historyIndex]);

  const restoreDataUrl = useCallback((dataUrl: string) => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    const img = new Image();
    img.onload = () => {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.restore();
    };
    img.src = dataUrl;
  }, []);

  // Size canvas cleanly to container with devicePixelRatio
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(rect.width * dpr);
      const targetH = Math.floor(rect.height * dpr);
      if (canvas.width === targetW && canvas.height === targetH) return;

      const prevUrl =
        canvas.width > 0 && canvas.height > 0 ? canvas.toDataURL("image/png") : null;

      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }

      if (prevUrl && historyIndex >= 0) {
        restoreDataUrl(prevUrl);
      } else {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          restoreDataUrl(saved);
          setHistory([saved]);
          setHistoryIndex(0);
        } else {
          const blank = canvas.toDataURL("image/png");
          setHistory([blank]);
          setHistoryIndex(0);
        }
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);
    return () => ro.disconnect();
  }, [historyIndex, restoreDataUrl]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const pos = getPointerPos(e);
    isDrawingRef.current = true;
    startPtRef.current = pos;
    lastPtRef.current = pos;

    if (tool === "line" || tool === "rect" || tool === "circle") {
      snapshotRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    } else {
      ctx.save();
      ctx.globalCompositeOperation =
        tool === "eraser" ? "destination-out" : "source-over";
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = tool === "eraser" ? Math.max(16, strokeWidth * 2.5) : strokeWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.lineTo(pos.x + 0.01, pos.y + 0.01);
      ctx.stroke();
      ctx.restore();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;

    const pos = getPointerPos(e);

    if (tool === "pen" || tool === "eraser") {
      ctx.save();
      ctx.globalCompositeOperation =
        tool === "eraser" ? "destination-out" : "source-over";
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = tool === "eraser" ? Math.max(16, strokeWidth * 2.5) : strokeWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      ctx.restore();
      lastPtRef.current = pos;
      return;
    }

    if (snapshotRef.current) {
      ctx.putImageData(snapshotRef.current, 0, 0);
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = strokeWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();

      const sx = startPtRef.current.x;
      const sy = startPtRef.current.y;
      if (tool === "line") {
        ctx.moveTo(sx, sy);
        ctx.lineTo(pos.x, pos.y);
      } else if (tool === "rect") {
        ctx.strokeRect(sx, sy, pos.x - sx, pos.y - sy);
      } else if (tool === "circle") {
        const rx = Math.abs(pos.x - sx) / 2;
        const ry = Math.abs(pos.y - sy) / 2;
        const cx = sx + (pos.x - sx) / 2;
        const cy = sy + (pos.y - sy) / 2;
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      }
      ctx.stroke();
      ctx.restore();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    snapshotRef.current = null;
    pushHistory();
  };

  const handleUndo = () => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    restoreDataUrl(history[nextIdx]);
    window.localStorage.setItem(STORAGE_KEY, history[nextIdx]);
  };

  const handleRedo = () => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    restoreDataUrl(history[nextIdx]);
    window.localStorage.setItem(STORAGE_KEY, history[nextIdx]);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    pushHistory();
  };

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const eCtx = exportCanvas.getContext("2d");
    if (!eCtx) return;

    const bg =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--surface")
        .trim() || "#ffffff";
    eCtx.fillStyle = bg;
    eCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    eCtx.drawImage(canvas, 0, 0);

    const link = document.createElement("a");
    link.download = "sagar-sketch.png";
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  };

  const tools: Array<{ id: ToolType; label: string; icon: React.ReactNode }> = [
    { id: "pen", label: "Pen", icon: <Pen size={15} /> },
    { id: "eraser", label: "Eraser", icon: <Eraser size={15} /> },
    { id: "line", label: "Line", icon: <Minus size={15} /> },
    { id: "rect", label: "Rectangle", icon: <Square size={15} /> },
    { id: "circle", label: "Circle", icon: <Circle size={15} /> },
  ];

  return (
    <section
      aria-label="Interactive drawing canvas"
      className="px-4 sm:px-6 md:px-10 py-16 md:py-24 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)] mb-1.5">
              PLAYGROUND / LEAVE A SKETCH
            </p>
            <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-normal tracking-[-0.04em] leading-[1.08] text-[var(--ink)]">
              Draw something before you go.
            </h2>
          </div>
          <span className="font-vante-mono text-[11px] uppercase tracking-[0.08em] text-[var(--mid)]">
            AUTO-SAVED LOCALLY
          </span>
        </div>

        <div
          ref={containerRef}
          className="relative w-full h-[360px] sm:h-[440px] md:h-[500px] rounded-[18px] border border-[var(--line)] bg-[var(--surface)] overflow-hidden"
          style={
            showGrid
              ? {
                  backgroundImage:
                    "radial-gradient(var(--line) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }
              : undefined
          }
        >
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-full block touch-none cursor-crosshair"
          />

          {/* Bottom Centered Floating Toolbar */}
          <div className="absolute bottom-3 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl sm:rounded-full border border-[var(--line)] bg-[var(--bg)]/95 sm:backdrop-blur-md px-3 py-2 shadow-lg">
            {/* Drawing Tools */}
            <div className="flex items-center gap-1">
              {tools.map((t) => {
                const active = tool === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTool(t.id)}
                    aria-label={t.label}
                    aria-pressed={active}
                    title={t.label}
                    className={`w-10 h-10 sm:w-8 sm:h-8 rounded-full inline-flex items-center justify-center border-0 transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--ink)] text-[var(--bg)]"
                        : "bg-transparent text-[var(--mid)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {t.icon}
                  </button>
                );
              })}
            </div>

            <span aria-hidden="true" className="w-px h-5 bg-[var(--line)]" />

            {/* Color Swatches */}
            <div className="flex items-center gap-1.5">
              {PRESET_COLORS.map((c) => {
                const active = strokeColor.toLowerCase() === c.toLowerCase() && tool !== "eraser";
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setStrokeColor(c);
                      if (tool === "eraser") setTool("pen");
                    }}
                    aria-label={`Color ${c}`}
                    className={`w-7 h-7 sm:w-5 sm:h-5 rounded-full border cursor-pointer transition-transform ${
                      active ? "scale-115 ring-2 ring-[var(--ink)] ring-offset-1 ring-offset-[var(--bg)]" : "border-[var(--line)]"
                    }`}
                    style={{ backgroundColor: c }}
                  />
                );
              })}
            </div>

            <span aria-hidden="true" className="hidden sm:inline-block w-px h-5 bg-[var(--line)]" />

            {/* Stroke Width */}
            <label className="hidden sm:flex items-center gap-1.5 px-1 text-[11px] font-vante-mono text-[var(--mid)]">
              <span>{strokeWidth}px</span>
              <input
                type="range"
                min={2}
                max={16}
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(Number(e.target.value))}
                aria-label="Stroke width"
                className="w-16 accent-[var(--ink)] cursor-pointer"
              />
            </label>

            <span aria-hidden="true" className="w-px h-5 bg-[var(--line)]" />

            {/* Utility Actions */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowGrid((g) => !g)}
                aria-label="Toggle grid"
                aria-pressed={showGrid}
                title="Toggle grid"
                className={`w-10 h-10 sm:w-8 sm:h-8 rounded-full inline-flex items-center justify-center border-0 cursor-pointer transition-colors ${
                  showGrid
                    ? "text-[var(--ink)] bg-[var(--surface-2)]"
                    : "text-[var(--mid)] bg-transparent hover:text-[var(--ink)]"
                }`}
              >
                <Grid size={15} />
              </button>
              <button
                type="button"
                onClick={handleUndo}
                disabled={historyIndex <= 0}
                aria-label="Undo"
                title="Undo"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-full inline-flex items-center justify-center border-0 bg-transparent text-[var(--mid)] hover:text-[var(--ink)] disabled:opacity-35 cursor-pointer"
              >
                <Undo2 size={15} />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={historyIndex >= history.length - 1}
                aria-label="Redo"
                title="Redo"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-full inline-flex items-center justify-center border-0 bg-transparent text-[var(--mid)] hover:text-[var(--ink)] disabled:opacity-35 cursor-pointer"
              >
                <Redo2 size={15} />
              </button>
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear canvas"
                title="Clear"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-full inline-flex items-center justify-center border-0 bg-transparent text-[var(--mid)] hover:text-[var(--ink)] cursor-pointer"
              >
                <Trash2 size={15} />
              </button>
              <button
                type="button"
                onClick={handleExport}
                aria-label="Download sketch PNG"
                title="Download PNG"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-full inline-flex items-center justify-center border-0 bg-transparent text-[var(--mid)] hover:text-[var(--ink)] cursor-pointer"
              >
                <Download size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
