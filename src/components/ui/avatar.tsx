import * as React from "react";
import { cn } from "@/lib/utils";

function Avatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar"
      className={cn(
        "relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-brand-border bg-accent select-none",
        className
      )}
      {...props}
    />
  );
}

function AvatarFallback({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-fallback"
      className={cn(
        "flex h-full w-full items-center justify-center text-2xl font-bold text-primary",
        className
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarFallback };
