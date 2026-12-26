import { cn } from "@/lib/utils";

interface ActProps {
  children: React.ReactNode;
  id?: string;
  /** 先頭の画面。PCでも文章を下に置く */
  first?: boolean;
}

/** DotField の図形1つと対になる、画面1枚ぶんの場面 */
export function Act({ children, id, first = false }: ActProps) {
  return (
    <section
      id={id}
      data-act
      className={cn("relative", first ? "min-h-[130svh]" : "min-h-[150svh]")}
    >
      <div
        className={cn(
          "sticky top-0 flex h-svh items-end px-5 pb-8 sm:px-[4vw]",
          !first && "min-[860px]:items-center"
        )}
      >
        <div data-act-body className="max-w-[33em] min-[860px]:max-w-[44vw]">
          {children}
        </div>
      </div>
    </section>
  );
}
