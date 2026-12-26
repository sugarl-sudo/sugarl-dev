import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

interface PillLinkProps extends React.ComponentProps<"a"> {
  asChild?: boolean;
}

export function PillLink({ asChild = false, className, ...props }: PillLinkProps) {
  const Comp = asChild ? Slot.Root : "a";

  return (
    <Comp
      className={cn(
        "inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-bold text-paper transition-colors hover:bg-paper hover:text-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-current",
        className
      )}
      {...props}
    />
  );
}
