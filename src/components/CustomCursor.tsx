'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(true);
  // Reactive position for the sharp center dot
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const trailingPos = useRef({ x: -200, y: -200 });
  const targetPos = useRef({ x: -200, y: -200 });
  const rafId = useRef<number>(0);

  // Device check — separate effect, runs once
  useEffect(() => {
    const checkDevice = () => {
      setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Cursor setup — only re-runs when isMobile changes (NOT on isVisible)
  useEffect(() => {
    if (isMobile) return;

    const onMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      // Update reactive state for the center dot
      setPos({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Dynamic hover listeners for interactive elements
    const addHoverListeners = () => {
      document.querySelectorAll(
        'a, button, select, input, textarea, [role="button"], .interactive-hover'
      ).forEach((el) => {
        el.addEventListener('pointerenter', () => setIsHovered(true));
        el.addEventListener('pointerleave', () => setIsHovered(false));
      });
    };
    addHoverListeners();

    // Re-bind on DOM changes (e.g. modals opening)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    // Smooth trailing ring animation — runs continuously
    const updateCursor = () => {
      const dx = targetPos.current.x - trailingPos.current.x;
      const dy = targetPos.current.y - trailingPos.current.y;
      trailingPos.current.x += dx * 0.15;
      trailingPos.current.y += dy * 0.15;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${trailingPos.current.x}px, ${trailingPos.current.y}px, 0)`;
      }
      rafId.current = requestAnimationFrame(updateCursor);
    };
    rafId.current = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, [isMobile]); // ← no isVisible here — prevents teardown/restart on every move

  // Hide entirely on touch devices
  if (isMobile) return null;

  return (
    <>
      {/* Outer trailing ring — always rendered, fades via opacity */}
      <div
        id="custom-trailing-cursor"
        ref={cursorRef}
        className={`fixed top-0 left-0 w-8 h-8 -mt-4 -ml-4 border pointer-events-none z-[9999] rounded-full transition-[opacity,background-color,border-color,transform] duration-300 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          isHovered
            ? 'scale-150 bg-white/10 border-[#E0E1DD]'
            : 'scale-100 border-[#778DA9]/80'
        }`}
        style={{ willChange: 'transform' }}
      />
      {/* Sharp center dot — uses reactive pos state so it actually follows the mouse */}
      <div
        id="custom-center-cursor"
        className="fixed pointer-events-none z-[9999] rounded-full bg-[#E0E1DD] w-1.5 h-1.5 transition-[opacity,transform] duration-150"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 0 : 1})`,
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  );
}
