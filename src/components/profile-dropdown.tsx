"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Menu } from "@base-ui/react/menu";
import type { User } from "firebase/auth";
import {
  Check,
  ChevronDown,
  Copy,
  Eye,
  LayoutList,
  Link2,
  Loader2,
  LogOut,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/store/use-auth-store";
import { useLinkStore } from "@/store/use-link-store";

interface ProfileDropdownProps {
  user: User;
}

export function ProfileDropdown({ user }: ProfileDropdownProps) {
  const router = useRouter();
  const isAuthPending = useAuthStore((state) => state.isAuthPending);
  const signOutUser = useAuthStore((state) => state.signOutUser);

  const links = useLinkStore((state) => state.links);
  const isLoadingLinks = useLinkStore((state) => state.isLoading);
  const hasLoadedLinks = useLinkStore((state) => state.hasLoaded);
  const setViewMode = useLinkStore((state) => state.setViewMode);

  const [shareStatus, setShareStatus] = React.useState<"idle" | "copied" | "error">(
    "idle"
  );
  const resetTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const userEmail = user.email || "";
  const displayName = userEmail.split("@")[0] || user.displayName || "사용자";
  const initial = displayName.slice(0, 1).toUpperCase();
  const shortUid =
    user.uid.length > 10 ? `${user.uid.slice(0, 8)}...` : user.uid;
  const linkCountText = isLoadingLinks && !hasLoadedLinks
    ? "불러오는 중"
    : `${links.length}개`;

  const getMyPageUrl = () => {
    if (typeof window === "undefined") {
      return `/u/${user.uid}`;
    }
    return `${window.location.origin}/u/${user.uid}`;
  };

  const setTemporaryStatus = (status: "copied" | "error") => {
    setShareStatus(status);
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setShareStatus("idle");
    }, 2000);
  };

  const handleCopyUrl = async () => {
    const url = getMyPageUrl();
    try {
      await navigator.clipboard.writeText(url);
      setTemporaryStatus("copied");
      toast.success("내 페이지 주소를 복사했습니다.");
    } catch {
      setTemporaryStatus("error");
      toast.error("주소를 복사하지 못했습니다. 다시 시도해 주세요.");
    }
  };

  const handleShare = async () => {
    const url = getMyPageUrl();
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${displayName} - MyLink`,
          text: `${displayName}님의 MyLink 페이지를 확인해 보세요.`,
          url,
        });
        return;
      } catch (error) {
        // 사용자가 공유 시트를 닫은 경우는 무시합니다.
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    await handleCopyUrl();
  };

  const handlePreview = () => {
    router.push(`/u/${user.uid}`);
  };

  const handleManageLinks = () => {
    setViewMode("owner");
    router.push("/links");
  };

  return (
    <Menu.Root>
      <Menu.Trigger
        disabled={isAuthPending}
        className="group inline-flex min-w-0 items-center gap-2 rounded-full border border-border bg-muted/60 py-1 pl-1 pr-2.5 text-left transition-colors outline-none hover:border-ring hover:bg-accent focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-60"
      >
        <Avatar className="size-7 shrink-0 border-border">
          {user.photoURL ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.photoURL}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="size-full object-cover"
            />
          ) : (
            <AvatarFallback className="text-[12px]">{initial}</AvatarFallback>
          )}
        </Avatar>
        <span className="max-w-[110px] truncate text-[12px] font-semibold text-foreground sm:max-w-[150px]">
          {displayName}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-data-[popup-open]:rotate-180"
        />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-50">
          <Menu.Popup className="w-[268px] origin-top-right overflow-hidden rounded-[12px] border border-border bg-popover text-popover-foreground shadow-level-3 outline-none transition-[opacity,transform] duration-150 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0">
            {/* 계정 요약 정보 */}
            <div className="p-3.5">
              <div className="flex items-center gap-3">
                <Avatar className="size-10 shrink-0 border-brand-border">
                  {user.photoURL ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.photoURL}
                      alt={displayName}
                      referrerPolicy="no-referrer"
                      className="size-full object-cover"
                    />
                  ) : (
                    <AvatarFallback className="text-[15px]">
                      {initial}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-bold leading-tight text-foreground">
                    {displayName}
                  </p>
                  {userEmail && (
                    <p
                      title={userEmail}
                      className="mt-0.5 truncate text-[12px] leading-tight text-muted-foreground"
                    >
                      {userEmail}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-[8px] border border-border bg-muted/70 p-2 text-[11px]">
                <div className="flex flex-col gap-0.5">
                  <span className="text-muted-foreground">저장된 링크</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                    <Link2 aria-hidden="true" className="size-3 text-primary" />
                    {linkCountText}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-muted-foreground">로그인 계정</span>
                  <span className="truncate font-semibold text-foreground">
                    Google
                  </span>
                </div>
                <div className="col-span-2 mt-1 flex items-center justify-between border-t border-border pt-1.5 font-mono text-[10px] text-muted-foreground">
                  <span>경로</span>
                  <span title={`users/${user.uid}/links`} className="truncate">
                    users/{shortUid}/links
                  </span>
                </div>
              </div>
            </div>

            <Menu.Separator className="h-px bg-border" />

            {/* 내 페이지 미리보기 / 공유 */}
            <div className="p-1.5">
              <Menu.Item
                onClick={handlePreview}
                className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[13px] font-medium text-foreground outline-none transition-colors data-[highlighted]:bg-accent"
              >
                <Eye aria-hidden="true" className="size-4 text-primary" />
                <span>내 페이지 미리보기</span>
              </Menu.Item>

              <Menu.Item
                onClick={handleManageLinks}
                className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[13px] font-medium text-foreground outline-none transition-colors data-[highlighted]:bg-accent"
              >
                <LayoutList
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
                <span>링크 관리 페이지</span>
              </Menu.Item>

              <Menu.Item
                closeOnClick={false}
                onClick={() => void handleCopyUrl()}
                className="flex cursor-pointer items-center justify-between gap-2.5 rounded-[8px] px-2.5 py-2 text-[13px] font-medium text-foreground outline-none transition-colors data-[highlighted]:bg-accent"
              >
                <span className="inline-flex items-center gap-2.5">
                  {shareStatus === "copied" ? (
                    <Check
                      aria-hidden="true"
                      className="size-4 text-primary"
                    />
                  ) : (
                    <Copy
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                  )}
                  <span>내 페이지 주소 복사</span>
                </span>
                {shareStatus === "copied" && (
                  <span className="text-[11px] font-semibold text-primary">
                    복사됨
                  </span>
                )}
                {shareStatus === "error" && (
                  <span className="text-[11px] font-semibold text-destructive">
                    실패
                  </span>
                )}
              </Menu.Item>

              <Menu.Item
                onClick={() => void handleShare()}
                className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[13px] font-medium text-foreground outline-none transition-colors data-[highlighted]:bg-accent"
              >
                <Share2
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
                <span>내 페이지 공유</span>
              </Menu.Item>
            </div>

            <Menu.Separator className="h-px bg-border" />

            {/* 로그아웃 */}
            <div className="p-1.5">
              <Menu.Item
                disabled={isAuthPending}
                onClick={() => void signOutUser()}
                className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[13px] font-medium text-destructive outline-none transition-colors data-[highlighted]:bg-destructive/15 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
              >
                {isAuthPending ? (
                  <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                ) : (
                  <LogOut aria-hidden="true" className="size-4" />
                )}
                <span>로그아웃</span>
              </Menu.Item>
            </div>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
