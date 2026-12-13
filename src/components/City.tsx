import { useEffect, useRef } from "react";
import { type Grid, type Px, H, W, city, clouds, frame, sky, stacks } from "./scene";

const FPS = 12;

function toCanvas(g: Grid) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  g.forEach((row, y) => row.forEach((fill, x) => {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, 1, 1);
    }
  }));
  return c;
}

export default function City() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = ref.current!.getContext("2d")!;
    const [skyC, cloudC, stackC, cityC] = [sky, clouds, stacks, city].map(toCanvas);
    const px = (list: Px[]) => list.forEach(([x, y, c]) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, 1, 1);
    });
    const draw = (t: number) => {
      const { cloudShift, steam, overlay } = frame(t);
      ctx.drawImage(skyC, 0, 0);
      ctx.drawImage(cloudC, cloudShift, 0);
      ctx.drawImage(cloudC, cloudShift - W, 0);
      ctx.drawImage(stackC, 0, 0);
      px(steam);
      ctx.drawImage(cityC, 0, 0);
      px(overlay);
    };

    // Deliberately ignores prefers-reduced-motion (owner's call).
    let id = 0;
    let last = -Infinity;
    const loop = (ms: number) => {
      if (ms - last >= 1000 / FPS) {
        last = ms;
        draw(ms / 1000);
      }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);

  return <canvas ref={ref} width={W} height={H} className="block w-full [image-rendering:pixelated]" aria-hidden />;
}
