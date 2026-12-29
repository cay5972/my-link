"use client";

import * as React from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { LinkItem } from "@/data/links";
import { useLinkStore } from "@/store/use-link-store";

interface DeleteLinkDialogProps {
  link: LinkItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteLinkDialog({
  link,
  open,
  onOpenChange,
}: DeleteLinkDialogProps) {
  const isSaving = useLinkStore((state) => state.isSaving);
  const deletePlaylistLink = useLinkStore((state) => state.deletePlaylistLink);

  const [error, setError] = React.useState<string | null>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    if (isSaving && !nextOpen) return;
    if (!nextOpen) {
      setError(null);
    }
    onOpenChange(nextOpen);
  };

  const handleConfirmDelete = async () => {
    if (!link) return;
    setError(null);
    const result = await deletePlaylistLink(link.id);
    if (result.ok) {
      onOpenChange(false);
    } else if (result.error) {
      setError(result.error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={!isSaving}>
        <DialogHeader>
          <DialogTitle>정말 삭제하시겠습니까?</DialogTitle>
          <DialogDescription>
            선택한 링크가 목록과 Firestore에서 영구적으로 삭제됩니다.
          </DialogDescription>
        </DialogHeader>

        {link && (
          <div className="rounded-[8px] border border-border bg-muted px-3 py-2.5">
            <p className="truncate text-[14px] font-semibold text-foreground">
              {link.title}
            </p>
          </div>
        )}

        <div
          role="alert"
          className="flex items-center gap-2 text-[13px] font-medium text-destructive"
        >
          <AlertTriangle aria-hidden="true" className="size-4 shrink-0" />
          <span>이 작업은 되돌릴 수 없습니다</span>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-[8px] border border-destructive/40 bg-destructive/10 px-3 py-2 text-[12px] font-medium text-destructive"
          >
            {error}
          </p>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="secondary"
            disabled={isSaving}
            onClick={() => handleOpenChange(false)}
          >
            취소
          </Button>
          <Button
            type="button"
            disabled={isSaving}
            onClick={() => void handleConfirmDelete()}
            className="bg-destructive text-white hover:bg-destructive/90 focus-visible:border-destructive focus-visible:ring-destructive/30"
          >
            {isSaving ? (
              <>
                <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                삭제 중...
              </>
            ) : (
              "삭제하기"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
