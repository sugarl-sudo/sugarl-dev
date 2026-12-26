export function TechBelt({ items }: { items: string[] }) {
  return (
    <div className="relative z-10 overflow-hidden bg-poster-yellow py-3.5">
      <div className="flex w-max animate-belt text-3xl leading-tight font-black whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none sm:text-5xl">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy} aria-label="使ってきた技術" className="flex">
            {items.map((item) => (
              <li key={item} className="mr-[0.9em]">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
