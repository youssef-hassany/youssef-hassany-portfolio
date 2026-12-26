"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Hammer } from "lucide-react";

/**
 * "What I built" strip under each project. It flashes once when scrolled into
 * view so people notice it, then slides open to show the list.
 */
export default function BuiltList({
  project,
  items,
}: {
  project: string;
  items: string[];
}) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const still = useReducedMotion();

  return (
    <motion.div
      className="built border-t-[3px] border-edge"
      initial="waiting"
      whileInView="seen"
      viewport={{ once: true, amount: 0.6 }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={listId}
        className="group relative isolate flex w-full cursor-pointer items-center gap-3 overflow-hidden bg-sun px-5 py-3 text-left text-night lg:px-7"
      >
        <span
          className="halftone absolute inset-y-0 right-0 -z-10 w-1/2 opacity-15 [mask-image:linear-gradient(to_left,black,transparent)]"
          aria-hidden
        />
        {/* Flash that sweeps across the strip */}
        <motion.span
          className="absolute inset-y-0 left-0 -z-10 w-1/3 bg-white motion-reduce:hidden"
          style={{ skewX: -20 }}
          variants={{ waiting: { x: "-150%" }, seen: { x: "450%" } }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeInOut" }}
          aria-hidden
        />

        <motion.span
          className="flex items-center gap-3"
          variants={{
            waiting: { scale: 1 },
            seen: {
              scale: [1, 1.14, 0.97, 1],
              rotate: [0, -2, 1, 0],
              transition: still
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.45 },
            },
          }}
        >
          <Hammer
            size={24}
            strokeWidth={2.5}
            aria-hidden
            className="transition-transform duration-200 group-hover:-rotate-[35deg] motion-reduce:transition-none"
          />
          <span className="font-display -skew-x-6 text-2xl uppercase leading-none">
            What I built
          </span>
          <span className="sr-only">in {project}</span>
        </motion.span>

        <span className="ml-auto flex items-center gap-2.5 font-semibold">
          <span className="max-sm:sr-only">
            {open ? "Close" : `See all ${items.length}`}
          </span>
          <span
            className={`flex h-8 w-8 items-center justify-center border-[3px] border-night bg-white transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          >
            <ChevronDown
              size={18}
              strokeWidth={3}
              aria-hidden
              className={open ? "" : "nudge"}
            />
          </span>
        </span>
      </button>

      <motion.div
        id={listId}
        inert={!open}
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: {
            height: "auto",
            transition: still
              ? { duration: 0 }
              : {
                  duration: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                  staggerChildren: 0.06,
                },
          },
          closed: { height: 0 },
        }}
        transition={
          still ? { duration: 0 } : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
        }
        className="overflow-hidden"
      >
        <ul className="grid gap-x-12 gap-y-4 border-t-[3px] border-edge px-5 py-6 md:grid-cols-2 lg:px-7">
          {items.map((item) => (
            <motion.li
              key={item}
              className="flex gap-3 text-[0.95rem] leading-relaxed"
              variants={{
                open: { opacity: 1, x: 0 },
                closed: { opacity: 0, x: -28 },
              }}
              transition={
                still
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 28 }
              }
            >
              <span
                className="mt-[0.45em] h-2.5 w-2.5 shrink-0 -skew-x-12 bg-accent"
                aria-hidden
              />
              {item}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
