import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';

function isInteractiveTarget(target) {
  if (!(target instanceof Element)) return null;
  return target.closest('a, button, [data-cursor-hover], input, textarea, [role="button"]');
}

export default function CustomCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const ringX = useMotionValue(0);
  const ringY = useMotionValue(0);
  const frameRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    setIsCoarsePointer(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  const updatePosition = useCallback((x, y) => {
    pointerRef.current.x = x;
    pointerRef.current.y = y;

    if (frameRef.current) return;

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      cursorX.set(pointerRef.current.x);
      cursorY.set(pointerRef.current.y);
      ringX.set(pointerRef.current.x);
      ringY.set(pointerRef.current.y);
      if (!isVisible) setIsVisible(true);
    });
  }, [cursorX, cursorY, isVisible, ringX, ringY]);

  useEffect(() => {
    const onPointerMove = (event) => {
      updatePosition(event.clientX, event.clientY);
    };

    const onPointerDown = () => setIsClicking(true);
    const onPointerUp = () => setIsClicking(false);

    const onPointerOver = (event) => {
      const interactive = isInteractiveTarget(event.target);
      if (!interactive) return;
      setIsHovering(true);
      setCursorText(interactive.dataset?.cursorLabel || '');
    };

    const onPointerOut = (event) => {
      const related = isInteractiveTarget(event.relatedTarget);
      if (related) return;
      setIsHovering(false);
      setCursorText('');
    };

    const onBlur = () => {
      setIsHovering(false);
      setIsClicking(false);
      setCursorText('');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    window.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('blur', onBlur);

    const handleVisibility = () => {
      if (document.hidden) {
        setIsHovering(false);
        setIsClicking(false);
        setCursorText('');
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [updatePosition]);

  if (isCoarsePointer) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          animate={{
            width: isClicking ? 24 : isHovering ? 48 : 34,
            height: isClicking ? 24 : isHovering ? 48 : 34,
            opacity: isVisible ? 1 : 0,
            borderColor: isHovering ? 'rgba(140, 168, 193, 0.72)' : 'rgba(148, 163, 184, 0.25)',
          }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{
            boxShadow: isHovering ? '0 0 14px rgba(140,168,193,0.22)' : 'none',
            backdropFilter: 'blur(2px)',
          }}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: cursorX, y: cursorY }}
      >
        <motion.div
          animate={{
            width: isClicking ? 5 : 7,
            height: isClicking ? 5 : 7,
            opacity: isVisible ? 1 : 0,
            scale: isClicking ? 0.75 : 1,
          }}
          transition={{ duration: 0.08, ease: 'linear' }}
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/85"
        />
      </motion.div>

      <AnimatePresence>
        {cursorText && (
          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999]"
            style={{ x: cursorX, y: cursorY }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.12 }}
          >
            <div className="absolute top-7 left-4 rounded-full border border-border/60 bg-obsidian/90 px-2 py-1 font-mono text-[9px] tracking-[0.28em] uppercase text-silver/85 backdrop-blur-sm whitespace-nowrap">
              {cursorText}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
