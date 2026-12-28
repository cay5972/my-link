import { LinkItemButton } from "@/components/link-item-button";
import type { LinkItem } from "@/data/links";
import { cn } from "@/lib/utils";

interface LinkListProps {
  links: LinkItem[];
  className?: string;
  ariaLabel?: string;
}

export function LinkList({
  links,
  className,
  ariaLabel = "강의 링크 목록",
}: LinkListProps) {
  return (
    <nav aria-label={ariaLabel} className={cn("w-full", className)}>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.id}>
            <LinkItemButton link={link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
