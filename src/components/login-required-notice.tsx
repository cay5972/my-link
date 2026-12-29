"use client";

import { Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/use-auth-store";

export function LoginRequiredNotice() {
  const isAuthPending = useAuthStore((state) => state.isAuthPending);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);

  return (
    <div className="flex flex-col items-center gap-3 rounded-[10px] border border-dashed border-border bg-muted/60 px-4 py-7 text-center">
      <div className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
        <Lock aria-hidden="true" className="size-4" />
      </div>
      <div className="space-y-1">
        <p className="text-[14px] font-semibold text-foreground">
          로그인 후 이용할 수 있습니다
        </p>
        <p className="text-[12px] leading-[18px] text-muted-foreground">
          Google 계정으로 로그인하면 나만의 링크 목록을
          <br />
          안전하게 저장하고 관리할 수 있습니다.
        </p>
      </div>
      <Button
        type="button"
        size="sm"
        disabled={isAuthPending}
        onClick={() => void signInWithGoogle()}
        className="mt-1"
      >
        {isAuthPending && (
          <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
        )}
        Google 로 로그인
      </Button>
    </div>
  );
}
