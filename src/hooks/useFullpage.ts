import { useCallback, useEffect, useRef, useState } from "react";

export const SECTIONS = [
  "home",
  "about",
  "skills",
  "projects",
  "contact",
] as const;

export type SectionId = (typeof SECTIONS)[number];

const ANIM_MS = 850;

function canScrollInside(el: HTMLElement | null, deltaY: number): boolean {
  let node: HTMLElement | null = el;
  while (node && node !== document.body) {
    const style = window.getComputedStyle(node);
    const oy = style.overflowY;
    const scrollable =
      (oy === "auto" || oy === "scroll") &&
      node.scrollHeight > node.clientHeight + 1;
    if (scrollable) {
      const atTop = node.scrollTop <= 0;
      const atBottom =
        node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if (deltaY < 0 && !atTop) return true;
      if (deltaY > 0 && !atBottom) return true;
      return false;
    }
    node = node.parentElement;
  }
  return false;
}

export function useFullpage(sectionCount = SECTIONS.length) {
  const [index, setIndex] = useState(0);
  const locked = useRef(false);
  const indexRef = useRef(0);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(sectionCount - 1, next));
      if (clamped === indexRef.current || locked.current) return;
      locked.current = true;
      indexRef.current = clamped;
      setIndex(clamped);
      window.setTimeout(() => {
        locked.current = false;
      }, ANIM_MS);
    },
    [sectionCount],
  );

  const goToId = useCallback(
    (id: SectionId) => {
      const i = SECTIONS.indexOf(id);
      if (i >= 0) goTo(i);
    },
    [goTo],
  );

  useEffect(() => {
    // Solo botones cambian de pestaña. El scroll/rueda/teclas no pasan de sección.
    const onWheel = (e: WheelEvent) => {
      if (canScrollInside(e.target as HTMLElement, e.deltaY)) return;
      e.preventDefault();
    };

    const onKey = (e: KeyboardEvent) => {
      if (
        ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(
          e.key,
        )
      ) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (canScrollInside(e.target as HTMLElement, 1)) return;
      // Evita el bounce/scroll de página; el cambio de sección no ocurre por swipe.
      if (e.cancelable) e.preventDefault();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return { index, goTo, goToId, currentId: SECTIONS[index] };
}
