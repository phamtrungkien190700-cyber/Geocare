import { useRef, useState, type PointerEvent, type ReactNode } from "react";

const panLimit = 56;

export function PannableMap({ children }: { children: ReactNode }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ pointer: number; x: number; y: number; scale: number } | null>(null);

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    const surface = event.currentTarget;
    const scale = surface.getBoundingClientRect().width / surface.offsetWidth;
    drag.current = { pointer: event.pointerId, x: event.clientX - offset.x * scale, y: event.clientY - offset.y * scale, scale };
    surface.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    if (active?.pointer !== event.pointerId) return;
    const limit = (value: number) => Math.min(panLimit, Math.max(-panLimit, value));
    setOffset({ x: limit((event.clientX - active.x) / active.scale), y: limit((event.clientY - active.y) / active.scale) });
  }

  return (
    <div className="street-map-3 pannable-map" onPointerDown={start} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }}>
      <div className="pannable-map-art" aria-hidden="true" style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}>
        {children}
      </div>
    </div>
  );
}
