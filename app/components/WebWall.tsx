"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RoundWeb } from "./Doodles";

type Splat = { id: number; x: number; y: number; size: number; turn: number };

const MAX_WEBS = 10;

/** Hero backdrop: clicking any empty spot sticks a web there. */
export default function WebWall({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [webs, setWebs] = useState<Splat[]>([]);
  const nextId = useRef(0);
  const still = useReducedMotion();

  const shoot = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    // Leave people alone when they are selecting text.
    if (window.getSelection()?.toString()) return;
    const box = e.currentTarget.getBoundingClientRect();
    const web: Splat = {
      id: nextId.current++,
      x: e.clientX - box.left,
      y: e.clientY - box.top,
      size: 130 + Math.random() * 90,
      turn: Math.random() * 360,
    };
    setWebs((old) => [...old, web].slice(-MAX_WEBS));
  };

  return (
    <section id="home" className={`cursor-crosshair ${className}`} onClick={shoot}>
      {children}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <AnimatePresence>
          {webs.map((web) => (
            <motion.div
              key={web.id}
              className="absolute text-white"
              style={{
                left: web.x - web.size / 2,
                top: web.y - web.size / 2,
                width: web.size,
                height: web.size,
                rotate: web.turn,
              }}
              initial={still ? { opacity: 0 } : { opacity: 1, scale: 0.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
            >
              <RoundWeb className="h-full w-full" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
