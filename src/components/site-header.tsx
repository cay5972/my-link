"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2, LogOut } from "lucide-react";
import { GoogleIcon } from "@/components/google-icon";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/use-auth-store";

export function SiteHeader() {
  const user = useAuthStore((state) => state.user);
  const isAuthReady = useAuthStore((state) => state.isAuthReady);
  const isAuthPending = useAuthStore((state) => state.isAuthPending);
  const authError = useAuthStore((state) => state.authError);
  const initAuthListener = useAuthStore((state) => state.initAuthListener);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const signOutUser = useAuthStore((state) => state.signOutUser);
  const clearAuthError = useAuthStore((state) => state.clearAuthError);

  React.useEffect(() => {
    const unsubscribe = initAuthListener();
    return () => {
      unsubscribe();
    };
  }, [initAuthListener]);

  const userDisplayName =
    user?.email?.split("@")[0] || user?.displayName || "사용자";
  const userInitial = userDisplayName.slice(0, 1).toUpperCase();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[960px] items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2 text-[15px] font-bold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          <span
            aria-hidden="true"
            className="inline-flex size-6 items-center justify-center rounded-[6px] border border-brand-border bg-accent font-mono text-[11px] font-bold text-primary"
          >
            M
          </span>
          MyLink
        </Link>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {!isAuthReady ? (
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground"
            >
              <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
              <span className="hidden sm:inline">인증 확인 중...</span>
            </div>
          ) : user ? (
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <Avatar className="size-7 shrink-0 border-border">
                  {user.photoURL ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.photoURL}
                      alt={userDisplayName}
                      referrerPolicy="no-referrer"
                      className="size-full object-cover"
                    />
                  ) : (
                    <AvatarFallback className="text-[12px]">
                      {userInitial}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className="min-w-0 max-w-[140px] sm:max-w-[200px]">
                  <p className="truncate text-[12px] font-semibold leading-tight text-foreground">
                    {userDisplayName}
                  </p>
                  {user.email && (
                    <p className="hidden truncate text-[11px] leading-tight text-muted-foreground sm:block">
                      {user.email}
                    </p>
                  )}
                </div>
              </div>

              <Button
                type="button"
                size="sm"
                variant="secondary"
                disabled={isAuthPending}
                onClick={() => void signOutUser()}
                className="shrink-0"
              >
                {isAuthPending ? (
                  <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
                ) : (
                  <LogOut aria-hidden="true" className="size-3.5" />
                )}
                로그아웃
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isAuthPending}
              onClick={() => void signInWithGoogle()}
              className="shrink-0 bg-card hover:bg-accent"
            >
              {isAuthPending ? (
                <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
              ) : (
                <GoogleIcon className="size-3.5" />
              )}
              Google 로 로그인
            </Button>
          )}
        </div>
      </div>

      {authError && (
        <div
          role="alert"
          className="border-t border-destructive/30 bg-destructive/10 px-4 py-2"
        >
          <div className="mx-auto flex max-w-[960px] items-center justify-between gap-3 text-[12px] text-destructive">
            <span>{authError}</span>
            <button
              type="button"
              onClick={clearAuthError}
              className="shrink-0 underline underline-offset-2 hover:opacity-80"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
