"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
  const setViewMode = useLinkStore((state) => state.setViewMode);

  const isOwner = viewMode === "owner";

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
        <LinkList links={links} />
        {isOwner && <AddLinkDialog />}
        <p className="mt-4 text-center text-[11px] text-muted-foreground">
          추가한 링크는 Firestore(users/anonymous/links)에 저장됩니다
        </p>
      </CardContent>
    </Card>
  );
}
