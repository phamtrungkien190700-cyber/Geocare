import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

const designWidth = 393;
const designHeight = 852;

export function MobileFrame({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const element = container.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / designWidth);
    });
    setScale(element.clientWidth / designWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    let frame = 0;

    function keepFieldVisible() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const field = document.activeElement;
        if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
        if (!container.current?.contains(field) || field.type === "checkbox") return;

        const bounds = field.getBoundingClientRect();
        const top = viewport?.offsetTop ?? 0;
        const bottom = top + (viewport?.height ?? window.innerHeight);
        if (bounds.bottom > bottom - 16) window.scrollBy(0, bounds.bottom - bottom + 16);
        else if (bounds.top < top + 16) window.scrollBy(0, bounds.top - top - 16);
      });
    }

    const element = container.current;
    element?.addEventListener("focusin", keepFieldVisible);
    viewport?.addEventListener("resize", keepFieldVisible);
    return () => {
      cancelAnimationFrame(frame);
      element?.removeEventListener("focusin", keepFieldVisible);
      viewport?.removeEventListener("resize", keepFieldVisible);
    };
  }, []);

  return (
    <div className="mobile-frame" ref={container}>
      <div className="design-frame" style={{ width: designWidth, height: designHeight, zoom: scale }}>
        {children}
      </div>
    </div>
  );
}
