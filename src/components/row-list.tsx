"use client";

import { motion, MotionConfig } from "framer-motion";
import { slideUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface Row {
  id: string;
  title: string;
  lines: string[];
  href?: string;
  /** リンク先を示す文言 */
  action?: string;
}

const HOVER_COLORS = [
  "before:bg-poster-orange",
  "before:bg-poster-yellow",
  "before:bg-poster-sky",
  "before:bg-poster-pink",
];

const rowClass =
  "relative isolate grid gap-x-8 gap-y-0.5 py-[18px] min-[860px]:grid-cols-[1fr_minmax(20em,40%)] min-[860px]:items-center";
const fillClass =
  "before:absolute before:inset-y-0 before:-inset-x-5 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-300 hover:before:scale-y-100 focus-visible:before:scale-y-100 focus-visible:outline-3 focus-visible:outline-ink motion-reduce:before:transition-none sm:before:-inset-x-[4vw]";

export function RowList({ rows }: { rows: Row[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <ul className="border-t-3 border-ink">
        {rows.map((row, i) => {
          const content = (
            <>
              <span className="text-lg leading-normal font-black sm:text-2xl">{row.title}</span>
              <span className="text-[15px]">
                {row.lines.filter(Boolean).map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                {row.action && (
                  <span className="mt-1 block font-bold underline decoration-2 underline-offset-4">
                    {row.action}
                  </span>
                )}
              </span>
            </>
          );
          return (
            <motion.li
              key={row.id}
              variants={slideUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="border-b-2 border-ink"
            >
              {row.href ? (
                <a href={row.href} className={cn(rowClass, fillClass, HOVER_COLORS[i % HOVER_COLORS.length])}>
                  {content}
                </a>
              ) : (
                <div className={rowClass}>{content}</div>
              )}
            </motion.li>
          );
        })}
      </ul>
    </MotionConfig>
  );
}
