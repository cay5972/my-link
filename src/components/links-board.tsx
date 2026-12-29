"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { AddLinkDialog } from "@/components/add-link-dialog";
import { LinkList } from "@/components/link-list";
import { ProfileHeader } from "@/components/profile-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLinkStore } from "@/store/use-link-store";

export function LinksBoard() {
  const profile = useLinkStore((state) => state.profile);
  const links = useLinkStore((state) => state.links);
  const viewMode = useLinkStore((state) => state.viewMode);
  const isLoading = useLinkStore((state) => state.isLoading);
  const isRefreshing = useLinkStore((state) => state.isRefreshing);
  const isSaving = useLinkStore((state) => state.isSaving);
  const hasLoaded = useLinkStore((state) => state.hasLoaded);
  const loadError = useLinkStore((state) => state.loadError);
  const setViewMode = useLinkStore((state) => state.setViewMode);
  const fetchLinks = useLinkStore((state) => state.fetchLinks);

  const isOwner = viewMode === "owner";
  const statusText = isSaving
    ? "저장 중..."
    : isRefreshing
      ? "갱신 중..."
      : null;

  React.useEffect(() => {
    void fetchLinks();
  }, [fetchLinks]);

  return (
    <Card className="mx-auto w-full max-w-[420px] gap-0 overflow-hidden">
      {/* 상단 바: 뒤로가기 + 소유자/방문자 보기 전환 */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted px-3 py-2 sm:px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          홈
        </Link>

        <div
          role="group"
          aria-label="보기 모드 전환"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-0.5"
        >
          <Button
            type="button"
            size="xs"
            variant={isOwner ? "default" : "ghost"}
            aria-pressed={isOwner}
            onClick={() => setViewMode("owner")}
            className="rounded-full"
          >
            소유자 보기
          </Button>
          <Button
            type="button"
            size="xs"
            variant={!isOwner ? "default" : "ghost"}
            aria-pressed={!isOwner}
            onClick={() => setViewMode("visitor")}
            className="rounded-full"
          >
            방문자 보기
          </Button>
        </div>
      </div>

      <ProfileHeader profile={profile} />

      <CardContent className="pb-6 sm:pb-8">
        {statusText && (
          <div
            role="status"
            aria-live="polite"
            className="mb-3 flex items-center justify-end gap-1.5 text-[12px] font-medium text-muted-foreground"
          >
            <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
            <span>{statusText}</span>
          </div>
        )}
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
            <LinkList links={links} showActions={isOwner} />
          </div>
        )}
        {isOwner && <AddLinkDialog />}
        <p className="mt-4 text-center text-[11px] text-muted-foreground">
          추가한 링크는 Firestore(users/anonymous/links)에 저장됩니다
        </p>
      </CardContent>
    </Card>
  );
}
