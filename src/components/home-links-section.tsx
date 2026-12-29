"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { AddLinkDialog } from "@/components/add-link-dialog";
import { LinkList } from "@/components/link-list";
import { LoginRequiredNotice } from "@/components/login-required-notice";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/use-auth-store";
import { useLinkStore } from "@/store/use-link-store";

export function HomeLinksSection() {
  const user = useAuthStore((state) => state.user);
  const isAuthReady = useAuthStore((state) => state.isAuthReady);

  const links = useLinkStore((state) => state.links);
  const userId = useLinkStore((state) => state.userId);
  const isLoading = useLinkStore((state) => state.isLoading);
  const isRefreshing = useLinkStore((state) => state.isRefreshing);
  const isSaving = useLinkStore((state) => state.isSaving);
  const hasLoaded = useLinkStore((state) => state.hasLoaded);
  const loadError = useLinkStore((state) => state.loadError);
  const fetchLinks = useLinkStore((state) => state.fetchLinks);

  React.useEffect(() => {
    if (isAuthReady && user && userId === user.uid) {
      void fetchLinks();
    }
  }, [isAuthReady, user, userId, fetchLinks]);

  const statusText = isSaving
    ? "저장 중..."
    : isRefreshing
      ? "갱신 중..."
      : null;

  return (
    <div className="mt-6 border-t border-border pt-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-[14px] font-semibold tracking-[-0.3px] text-foreground">
          모아둔 링크
        </h2>
        {user && statusText && (
          <span
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground"
          >
            <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
            {statusText}
          </span>
        )}
      </div>

      {!isAuthReady ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-center gap-2 py-6 text-[13px] text-muted-foreground"
        >
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          <span>로그인 상태를 확인하는 중...</span>
        </div>
      ) : !user ? (
        <LoginRequiredNotice />
      ) : (
        <>
          {isLoading && links.length === 0 ? (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center justify-center gap-2 py-6 text-[13px] text-muted-foreground"
            >
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              <span>링크를 불러오는 중...</span>
            </div>
          ) : loadError && links.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <p className="text-[13px] text-destructive">{loadError}</p>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => void fetchLinks()}
              >
                다시 시도
              </Button>
            </div>
          ) : hasLoaded && links.length === 0 ? (
            <p className="py-6 text-center text-[13px] text-muted-foreground">
              등록된 링크가 없습니다.
            </p>
          ) : (
            <div
              aria-busy={isRefreshing || isSaving}
              className={
                isRefreshing || isSaving
                  ? "opacity-60 transition-opacity"
                  : "transition-opacity"
              }
            >
              <LinkList links={links} showActions />
            </div>
          )}

          <AddLinkDialog />
        </>
      )}
    </div>
  );
}
