import type { Metadata } from "next";
import { LinksBoard } from "@/components/links-board";
import { DEFAULT_PROFILE } from "@/data/links";

export const metadata: Metadata = {
  title: `${DEFAULT_PROFILE.name} - 링크 목록`,
  description: DEFAULT_PROFILE.bio,
};

export default function LinksPage() {
  return (
    <main className="flex flex-1 items-start justify-center overflow-x-hidden bg-background px-4 py-10 sm:py-16">
      <LinksBoard />
    </main>
  );
}
