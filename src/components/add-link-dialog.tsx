"use client";

import * as React from "react";
import { Plus } from "lucide-react";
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
import { useLinkStore, type AddLinkErrors } from "@/store/use-link-store";

export function AddLinkDialog() {
  const addPlaylistLink = useLinkStore((state) => state.addPlaylistLink);
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [url, setUrl] = React.useState("");
  const [errors, setErrors] = React.useState<AddLinkErrors>({});

  const resetForm = () => {
    setTitle("");
    setUrl("");
    setErrors({});
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      resetForm();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = addPlaylistLink(title, url);

    if (!result.ok) {
      setErrors(result.errors ?? {});
      return;
    }

    resetForm();
    setOpen(false);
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
            제목과 유튜브 재생목록 주소를 입력하면 목록 맨 아래에 추가됩니다.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="playlist-title"
              className="text-[13px] font-semibold text-foreground"
            >
              제목
            </label>
            <Input
              id="playlist-title"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (errors.title) {
                  setErrors((prev) => ({ ...prev, title: undefined }));
                }
              }}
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
              유튜브 재생목록 주소
            </label>
            <Input
              id="playlist-url"
              type="url"
              value={url}
              onChange={(event) => {
                setUrl(event.target.value);
                if (errors.url) {
                  setErrors((prev) => ({ ...prev, url: undefined }));
                }
              }}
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

          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              onClick={() => handleOpenChange(false)}
            >
              취소
            </Button>
            <Button type="submit" variant="default">
              추가하기
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
