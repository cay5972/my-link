import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { LinkItem } from "@/data/links";
import { cn } from "@/lib/utils";

interface LinkItemButtonProps {
  link: LinkItem;
  className?: string;
}

export function LinkItemButton({ link, className }: LinkItemButtonProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "h-auto w-full justify-between rounded-[10px] py-3.5",
        className
      )}
    >
      <span className="truncate">{link.title}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground transition-colors group-hover/button:text-brand-text"
      />
    </a>
  );
}
