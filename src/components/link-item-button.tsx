"use client";

import * as React from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Loader2,
  Pencil,
  Trash2,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { LinkItem } from "@/data/links";
import { cn } from "@/lib/utils";
import {
  MAX_TITLE_LENGTH,
  validateLinkTitle,
  validateYoutubePlaylistUrl,
} from "@/lib/youtube";
import { useLinkStore, type AddLinkErrors } from "@/store/use-link-store";

interface InlineEditFormProps {
  link: LinkItem;
  className?: string;
  onCancel?: () => void;
}

function InlineEditForm({ link, className, onCancel }: InlineEditFormProps) {
  const links = useLinkStore((state) => state.links);
  const isSaving = useLinkStore((state) => state.isSaving);
  const updatePlaylistLink = useLinkStore((state) => state.updatePlaylistLink);

  const [title, setTitle] = React.useState(link.title);
  const [url, setUrl] = React.useState(link.url);
  const [errors, setErrors] = React.useState<AddLinkErrors>({});
  const [confirmMessage, setConfirmMessage] = React.useState<string | null>(
    null
  );

  const titleInputRef = React.useRef<HTMLInputElement>(null);
  const urlInputRef = React.useRef<HTMLInputElement>(null);

  const otherTitles = React.useMemo(
    () => links.filter((item) => item.id !== link.id).map((item) => item.title),
    [links, link.id]
  );
  const otherUrls = React.useMemo(
    () => links.filter((item) => item.id !== link.id).map((item) => item.url),
    [links, link.id]
  );

  const trimmedTitleLength = title.trim().length;
  const isTitleTooLong = trimmedTitleLength > MAX_TITLE_LENGTH;

  const validateTitleField = (value: string) => {
    const result = validateLinkTitle(value, otherTitles);
    setErrors((prev) => ({
      ...prev,
      title: result.ok ? undefined : result.error,
      form: undefined,
    }));
  };

  const validateUrlField = (value: string) => {
    const result = validateYoutubePlaylistUrl(value, otherUrls);
    setErrors((prev) => ({
      ...prev,
      url: result.ok ? undefined : result.error,
      form: undefined,
    }));
  };

  const submitEdit = async (allowNonPlaylist: boolean) => {
    const result = await updatePlaylistLink(link.id, title, url, {
      allowNonPlaylist,
    });

    if (result.ok) {
      setErrors({});
      setConfirmMessage(null);
      onCancel?.();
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
    void submitEdit(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLFormElement>) => {
    if (event.key === "Escape" && !isSaving) {
      event.preventDefault();
      onCancel?.();
    }
  };

  const titleId = `edit-title-${link.id}`;
  const titleErrorId = `edit-title-error-${link.id}`;
  const urlId = `edit-url-${link.id}`;
  const urlErrorId = `edit-url-error-${link.id}`;

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      noValidate
      className={cn(
        "flex flex-col gap-3 rounded-[10px] border border-ring bg-card p-3.5 shadow-sm",
        className
      )}
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={titleId}
            className="text-[12px] font-semibold text-foreground"
          >
            제목
          </label>
          <span
            className={cn(
              "font-mono text-[11px]",
              isTitleTooLong
                ? "font-semibold text-destructive"
                : "text-muted-foreground"
            )}
          >
            {trimmedTitleLength}/{MAX_TITLE_LENGTH}
          </span>
        </div>
        <Input
          ref={titleInputRef}
          id={titleId}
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
          aria-describedby={errors.title ? titleErrorId : undefined}
          autoFocus
          className="h-9 text-[13px]"
        />
        {errors.title && (
          <p
            id={titleErrorId}
            role="alert"
            className="text-[12px] font-medium text-destructive"
          >
            {errors.title}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={urlId}
          className="text-[12px] font-semibold text-foreground"
        >
          주소
        </label>
        <Input
          ref={urlInputRef}
          id={urlId}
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
          aria-describedby={errors.url ? urlErrorId : undefined}
          className="h-9 text-[13px]"
        />
        {errors.url && (
          <p
            id={urlErrorId}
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
          className="flex flex-col gap-2.5 rounded-[8px] border border-brand-border bg-muted p-2.5"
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
              onClick={() => void submitEdit(true)}
            >
              {isSaving ? (
                <>
                  <Loader2
                    aria-hidden="true"
                    className="size-3.5 animate-spin"
                  />
                  저장 중...
                </>
              ) : (
                "그래도 저장"
              )}
            </Button>
          </div>
        </div>
      )}

      {!confirmMessage && (
        <div className="flex justify-end gap-2 pt-0.5">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={isSaving}
            onClick={() => onCancel?.()}
          >
            취소
          </Button>
          <Button type="submit" size="sm" variant="default" disabled={isSaving}>
            {isSaving ? (
              <>
                <Loader2
                  aria-hidden="true"
                  className="size-3.5 animate-spin"
                />
                저장 중...
              </>
            ) : (
              "저장"
            )}
          </Button>
        </div>
      )}
    </form>
  );
}

interface LinkItemButtonProps {
  link: LinkItem;
  className?: string;
  showActions?: boolean;
  isEditing?: boolean;
  onStartEdit?: () => void;
  onCancelEdit?: () => void;
  onRequestDelete?: () => void;
}

export function LinkItemButton({
  link,
  className,
  showActions = false,
  isEditing = false,
  onStartEdit,
  onCancelEdit,
  onRequestDelete,
}: LinkItemButtonProps) {
  const isSaving = useLinkStore((state) => state.isSaving);

  if (isEditing) {
    return (
      <InlineEditForm link={link} className={className} onCancel={onCancelEdit} />
    );
  }

  return (
    <div className={cn("flex w-full items-center gap-1.5", className)}>
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({ variant: "outline", size: "lg" }),
          "h-auto min-w-0 flex-1 justify-between rounded-[10px] py-3.5"
        )}
      >
        <span className="truncate">{link.title}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-colors group-hover/button:text-brand-text"
        />
      </a>

      {showActions && (
        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={isSaving}
            onClick={() => onStartEdit?.()}
            aria-label={`${link.title} 수정`}
            title="수정"
            className="size-9 rounded-[8px] text-muted-foreground hover:text-foreground"
          >
            <Pencil aria-hidden="true" className="size-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={isSaving}
            onClick={() => onRequestDelete?.()}
            aria-label={`${link.title} 삭제`}
            title="삭제"
            className="size-9 rounded-[8px] text-destructive hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
