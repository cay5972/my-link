"use client";

import * as React from "react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

/**
 * 프로젝트 테마 토큰(--popover, --border, --primary, --destructive)을 따르는 Sonner Toaster.
 * 다크/라이트 테마 및 CSS @media 색상 변수 변경을 자동으로 반영합니다.
 */
export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      position="bottom-center"
      richColors={false}
      toastOptions={{
        classNames: {
          toast:
            "font-sans border border-border bg-popover text-popover-foreground shadow-level-3",
          title: "text-[13px] font-semibold text-foreground",
          description: "text-[12px] text-muted-foreground",
          success: "border-brand-border/60",
          error: "border-destructive/60",
          actionButton:
            "bg-primary text-primary-foreground font-semibold rounded-full",
          cancelButton:
            "bg-secondary text-secondary-foreground font-medium rounded-full",
        },
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--success-bg": "var(--popover)",
          "--success-text": "var(--brand-text)",
          "--success-border": "var(--brand-base)",
          "--error-bg": "var(--popover)",
          "--error-text": "var(--destructive)",
          "--error-border": "var(--destructive)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
}
