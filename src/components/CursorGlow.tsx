import { useEffect, useRef } from "react";

type Trail = { x: number; y: number; life: number; id: number };

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });
  const trails = useRef<Trail[]>([]);
  const idRef = useRef(0);
  const raf = useRef(0);
  const lastSpawn = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const onMove = (e: PointerEvent) => {
      pos.current.tx = e.clientX / window.innerWidth;
      pos.current.ty = e.clientY / window.innerHeight;
      document.documentElement.style.setProperty("--mx", String(pos.current.tx));
      document.documentElement.style.setProperty("--my", String(pos.current.ty));
      document.documentElement.style.setProperty("--mxpx", e.clientX + "px");
      document.documentElement.style.setProperty("--mypx", e.clientY + "px");
      document.documentElement.classList.add("has-pointer");
    };

    const onLeave = () => document.documentElement.classList.remove("has-pointer");

    const tick = (t: number) => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;

      if (glowRef.current) {
        glowRef.current.style.transform =
          `translate3d(${p.x * window.innerWidth}px, ${p.y * window.innerHeight}px, 0) translate(-50%, -50%)`;
      }

      const moved =
        Math.hypot((p.tx - p.x) * window.innerWidth, (p.ty - p.y) * window.innerHeight) > 0.4;

      if (moved && t - lastSpawn.current > 22) {
        lastSpawn.current = t;
        trails.current.push({
          x: p.x * window.innerWidth,
          y: p.y * window.innerHeight,
          life: 1,
          id: idRef.current++,
        });
        if (trails.current.length > 22) trails.current.shift();
      }

      trails.current = trails.current
        .map((dot) => ({ ...dot, life: dot.life - 0.03 }))
        .filter((dot) => dot.life > 0);

      if (trailRef.current) {
        trailRef.current.innerHTML = trails.current
          .map(
            (dot) =>
              `<span class="cursor-trail__dot" style="transform:translate3d(${dot.x}px,${dot.y}px,0) translate(-50%,-50%) scale(${0.3 + dot.life});opacity:${dot.life * 0.55}"></span>`
          )
          .join("");
      }

      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf.current);
      document.documentElement.classList.remove("has-pointer");
    };
  }, []);

  return (
    <div className="cursor-fx" aria-hidden>
      <div className="cursor-trail" ref={trailRef} />
      <div className="cursor-glow" ref={glowRef} />
      <div className="cursor-spotlight" />
    </div>
  );
}
