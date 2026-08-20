import { useEffect, useMemo, useRef } from 'react';
import { WallJumpEngine, type WallJumpSnapshot } from '../lib/wallJumpEngine';
import { drawWallJump, WALL_JUMP_HEIGHT } from '../lib/wallJumpRenderer';
import { getWallMap, type MonkeyId, type WallMapId } from '../lib/wallJumpCustomization';

type WallJumpCanvasProps = {
  runKey: number;
  onSnapshot: (snapshot: WallJumpSnapshot) => void;
  onGameOver: (snapshot: WallJumpSnapshot) => void;
  character: MonkeyId;
  map: WallMapId;
};

export function WallJumpCanvas({ runKey, onSnapshot, onGameOver, character, map }: WallJumpCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snapshotCallback = useRef(onSnapshot);
  const gameOverCallback = useRef(onGameOver);
  const engine = useMemo(() => new WallJumpEngine(), [runKey]);
  snapshotCallback.current = onSnapshot;
  gameOverCallback.current = onGameOver;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const configureCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const width = bounds.width || window.innerWidth || 360;
      const height = bounds.height || window.innerHeight || WALL_JUMP_HEIGHT;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const scale = Math.max(height / WALL_JUMP_HEIGHT, 0.1);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio * scale, 0, 0, pixelRatio * scale, 0, 0);
      context.imageSmoothingEnabled = false;
      engine.setWorldWidth(width / scale);
    };
    configureCanvas();
    const startTheme = getWallMap(map).themeIndex;
    drawWallJump(context, engine.snapshot(), engine, character, startTheme);
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(configureCanvas);
    resizeObserver?.observe(canvas);
    window.addEventListener('resize', configureCanvas);

    let frame = 0;
    let previousTime = performance.now();
    let lastReport = 0;
    let gameOverReported = false;

    const animate = (time: number) => {
      const deltaTime = Math.min((time - previousTime) / 1000, 0.025);
      previousTime = time;
      engine.update(deltaTime);
      const snapshot = engine.snapshot();
      drawWallJump(context, snapshot, engine, character, startTheme);

      if (time - lastReport > 80 || snapshot.isGameOver) {
        snapshotCallback.current(snapshot);
        lastReport = time;
      }
      if (snapshot.isGameOver && !gameOverReported) {
        gameOverReported = true;
        gameOverCallback.current(snapshot);
      }
      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', configureCanvas);
      window.cancelAnimationFrame(frame);
    };
  }, [character, engine, map]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.code !== 'Space') return;
      event.preventDefault();
      engine.tap();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [engine]);

  return <canvas ref={canvasRef} className="wall-jump-canvas" onPointerDown={(event) => { if (event.button === 0) engine.tap(); }} aria-label="Игра Прыгун по стенам" />;
}
