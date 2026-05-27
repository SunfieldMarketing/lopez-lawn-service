"use client";

import { useRef, useState, useCallback, useEffect } from "react";

const BEFORE_SRC =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB9cppAr2F9RY3p41XtOcSLWW6nZJUZOXDacFCRI9PN7oHk-nFp6_vyhPKJLVadFoXslG7CGZsSKXluukECuXe9DbuJiGf80S1XN1rk0_g43ZCouY1Q1YTHv19hs6a76M1IC9tq5tWN6lwpq8ZIjF5u5wgOKsQr294nj80eenA1zK7WWfeZHWcJwiev7_mhkN_YlE0_7IxLtxjKw2D6d7zH-j9Tsw5ibeypd0lOxPzzlqhG5aNy9xoePUpo5_rgXMgUsE2GfufAsQO-";

const AFTER_SRC =
  "https://lh3.googleusercontent.com/aida/ADBb0uj0CPm04yli_JAoKh-3WTXuaufFdEUJ88GwD0g_wWb7bA_a8cgUXJHpo0b-P4R69erDytMsviJO6EzyrBl-KT_pdDOaTET6UhLq9kDI6mqtiW2bvxqrQohMUpG7dc_v4M3el_L9O52-sPFj0ODOS6sayR_Cgkgd3cSbRRqRyVaiYsTBJANkufwF2CO47v0dOlRG_lq1VjVZNUntouVE5y6hKuTIXyIGwiU4yp1Xn8srem-vgnu7ZwpWLxZC";

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(0, Math.min(100, pct));
    setPosition(pct);
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    updatePosition(e.clientX);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    updatePosition(e.touches[0].clientX);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging.current) return;
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      updatePosition(x);
    };
    const onEnd = () => {
      isDragging.current = false;
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
    window.addEventListener("touchmove", onMove as EventListener, { passive: true });
    window.addEventListener("touchend", onEnd);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onEnd);
      window.removeEventListener("touchmove", onMove as EventListener);
      window.removeEventListener("touchend", onEnd);
    };
  }, [updatePosition]);

  const handleContainerClick = (e: React.MouseEvent) => {
    updatePosition(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      className="comparison-slider rounded-2xl overflow-hidden shadow-xl cursor-ew-resize select-none"
      onClick={handleContainerClick}
    >
      {/* AFTER image (bottom layer) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={AFTER_SRC}
        alt="Transformed lush green lawn after professional landscaping"
        className="img-after"
        draggable={false}
      />

      {/* BEFORE image (clipped top layer) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={BEFORE_SRC}
        alt="Neglected lawn before landscaping service"
        className="img-before"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        draggable={false}
      />

      {/* Labels */}
      <div className="absolute top-4 left-4 z-30 px-3 py-1 bg-black/60 text-white text-[10px] font-bold rounded uppercase tracking-widest border border-white/20 pointer-events-none">
        Before
      </div>
      <div className="absolute top-4 right-4 z-30 px-3 py-1 bg-primary/80 text-white text-[10px] font-bold rounded uppercase tracking-widest border border-white/20 pointer-events-none">
        After Pro-Max
      </div>

      {/* Divider Handle */}
      <div
        className="slider-control"
        style={{ left: `${position}%` }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        <div className="slider-button">
          <span
            className="material-symbols-outlined text-white"
            style={{ fontVariationSettings: "'wght' 700", fontSize: "20px" }}
          >
            unfold_more
          </span>
        </div>
      </div>
    </div>
  );
}
