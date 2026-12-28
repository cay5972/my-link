"use client";

import * as React from "react";
import { AlertTriangle, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  MAX_TITLE_LENGTH,
  validateLinkTitle,
  validateYoutubePlaylistUrl,
} from "@/lib/youtube";
import { useLinkStore, type AddLinkErrors } from "@/store/use-link-store";

export function AddLinkDialog() {
  const links = useLinkStore((state) => state.links);
  const isSaving = useLinkStore((state) => state.isSaving);
  const addPlaylistLink = useLinkStore((state) => state.addPlaylistLink);

  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [url, setUrl] = React.useState("");
  const [errors, setErrors] = React.useState<AddLinkErrors>({});
  const [confirmMessage, setConfirmMessage] = React.useState<string | null>(
    null
  );

  const titleInputRef = React.useRef<HTMLInputElement>(null);
  const urlInputRef = React.useRef<HTMLInputElement>(null);

  const existingTitles = React.useMemo(
    () => links.map((item) => item.title),
    [links]
  );
  const existingUrls = React.useMemo(
    () => links.map((item) => item.url),
    [links]
  );

  const trimmedTitleLength = title.trim().length;
  const isTitleTooLong = trimmedTitleLength > MAX_TITLE_LENGTH;

  const resetForm = () => {
    setTitle("");
    setUrl("");
    setErrors({});
    setConfirmMessage(null);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (isSaving && !nextOpen) return;
    setOpen(nextOpen);
    if (!nextOpen) {
      resetForm();
    }
  };

  const validateTitleField = (value: string) => {
    const result = validateLinkTitle(value, existingTitles);
    setErrors((prev) => ({
      ...prev,
      title: result.ok ? undefined : result.error,
      form: undefined,
    }));
  };

  const validateUrlField = (value: string) => {
    const result = validateYoutubePlaylistUrl(value, existingUrls);
    setErrors((prev) => ({
      ...prev,
      url: result.ok ? undefined : result.error,
      form: undefined,
    }));
  };

  const submitLink = async (allowNonPlaylist: boolean) => {
    const result = await addPlaylistLink(title, url, { allowNonPlaylist });

    if (result.ok) {
      resetForm();
      setOpen(false);
      return;
    }

    if (result.needsConfirmation && result.warning) {
      setErrors({});
      setConfirmMessage(result.warning);
      return;
    }

    setConfirmMessage(null);
    const nextErrors = result.errors ?? {};
    setErrors(nextErrors);

    if (nextErrors.title) {
      titleInputRef.current?.focus();
    } else if (nextErrors.url) {
      urlInputRef.current?.focus();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitLink(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="default"
            size="lg"
            className="mt-4 w-full rounded-[10px]"
          />
        }
      >
        <Plus aria-hidden="true" />
        링크 추가
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>링크 추가</DialogTitle>
          <DialogDescription>
            제목과 유튜브 재생목록 주소를 입력하면 목록 맨 위에 추가됩니다.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="playlist-title"
                className="text-[13px] font-semibold text-foreground"
              >
                제목
              </label>
              <span
                className={`font-mono text-[11px] ${
                  isTitleTooLong
                    ? "font-semibold text-destructive"
                    : "text-muted-foreground"
                }`}
              >
                {trimmedTitleLength}/{MAX_TITLE_LENGTH}
              </span>
            </div>
            <Input
              ref={titleInputRef}
              id="playlist-title"
              type="text"
              value={title}
              disabled={isSaving}
              onChange={(event) => {
                const nextValue = event.target.value;
                setTitle(nextValue);
                if (confirmMessage) setConfirmMessage(null);
                if (errors.title || errors.form) {
                  validateTitleField(nextValue);
                }
              }}
              onBlur={() => validateTitleField(title)}
              placeholder="예: 미적분학 강의"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "playlist-title-error" : undefined}
              autoFocus
            />
            {errors.title && (
              <p
                id="playlist-title-error"
                role="alert"
                className="text-[12px] font-medium text-destructive"
              >
                {errors.title}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="playlist-url"
              className="text-[13px] font-semibold text-foreground"
            >
              주소
            </label>
            <Input
              ref={urlInputRef}
              id="playlist-url"
              type="url"
              value={url}
              disabled={isSaving}
              onChange={(event) => {
                const nextValue = event.target.value;
                setUrl(nextValue);
                if (confirmMessage) setConfirmMessage(null);
                if (errors.url || errors.form) {
                  validateUrlField(nextValue);
                }
              }}
              onBlur={() => validateUrlField(url)}
              placeholder="https://www.youtube.com/playlist?list=..."
              aria-invalid={Boolean(errors.url)}
              aria-describedby={errors.url ? "playlist-url-error" : undefined}
            />
            {errors.url && (
              <p
                id="playlist-url-error"
                role="alert"
                className="text-[12px] font-medium text-destructive"
              >
                {errors.url}
              </p>
            )}
          </div>

          {errors.form && (
            <p
              role="alert"
              className="rounded-[8px] border border-destructive/40 bg-destructive/10 px-3 py-2 text-[12px] font-medium text-destructive"
            >
              {errors.form}
            </p>
          )}

          {confirmMessage && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-[10px] border border-brand-border bg-muted p-3"
            >
              <div className="flex items-start gap-2 text-[12px] leading-[18px] text-foreground">
                <AlertTriangle
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-brand-text"
                />
                <p>{confirmMessage}</p>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={isSaving}
                  onClick={() => {
                    setConfirmMessage(null);
                    urlInputRef.current?.focus();
                  }}
                >
                  다시 입력
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="default"
                  disabled={isSaving}
                  onClick={() => void submitLink(true)}
                >
                  {isSaving ? (
                    <>
                      <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
                      저장 중...
                    </>
                  ) : (
                    "그래도 추가"
                  )}
                </Button>
              </div>
            </div>
          )}

          {!confirmMessage && (
            <DialogFooter>
              <Button
                type="button"
                variant="secondary"
                disabled={isSaving}
                onClick={() => handleOpenChange(false)}
              >
                취소
              </Button>
              <Button type="submit" variant="default" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                    저장 중...
                  </>
                ) : (
                  "추가하기"
                )}
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
