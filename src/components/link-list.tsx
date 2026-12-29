"use client";

import * as React from "react";
import { DeleteLinkDialog } from "@/components/delete-link-dialog";
import { LinkItemButton } from "@/components/link-item-button";
import type { LinkItem } from "@/data/links";
import { cn } from "@/lib/utils";

interface LinkListProps {
  links: LinkItem[];
  className?: string;
  ariaLabel?: string;
  showActions?: boolean;
}

export function LinkList({
  links,
  className,
  ariaLabel = "강의 링크 목록",
  showActions = false,
}: LinkListProps) {
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [deletingLink, setDeletingLink] = React.useState<LinkItem | null>(null);

  const activeEditingId =
    showActions && editingId && links.some((link) => link.id === editingId)
      ? editingId
      : null;
  const activeDeletingLink = showActions ? deletingLink : null;

  return (
    <>
      <nav aria-label={ariaLabel} className={cn("w-full", className)}>
        <ul className="flex flex-col gap-3">
          {links.map((link) => (
            <li key={link.id}>
              <LinkItemButton
                link={link}
                showActions={showActions}
                isEditing={activeEditingId === link.id}
                onStartEdit={() => setEditingId(link.id)}
                onCancelEdit={() => setEditingId(null)}
                onRequestDelete={() => {
                  setEditingId(null);
                  setDeletingLink(link);
                }}
              />
            </li>
          ))}
        </ul>
      </nav>

      <DeleteLinkDialog
        link={activeDeletingLink}
        open={Boolean(activeDeletingLink)}
        onOpenChange={(open) => {
          if (!open) setDeletingLink(null);
        }}
      />
    </>
  );
}
