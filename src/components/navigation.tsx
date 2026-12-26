"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const pillClass =
  "rounded-full px-3.5 py-2 leading-normal font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="メインナビゲーション"
        className="flex items-center gap-1 px-4 py-3 text-sm sm:px-[3vw] [&_a]:pointer-events-auto"
      >
        <Link href="/" className={cn(pillClass, "mr-auto bg-paper text-[15px] font-black text-ink ring-2 ring-ink")}>
          佐藤裕太
        </Link>
        {NAV_ITEMS.map((item) => {
          const current = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                pillClass,
                current ? "bg-paper text-ink ring-2 ring-ink" : "bg-ink text-paper hover:bg-paper hover:text-ink"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
