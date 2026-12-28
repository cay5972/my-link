import type { Metadata } from "next";
import { LinkList } from "@/components/link-list";
import { ProfileHeader } from "@/components/profile-header";
import { Card, CardContent } from "@/components/ui/card";
import { DEFAULT_PROFILE, DUMMY_LINKS } from "@/data/links";

export const metadata: Metadata = {
  title: `${DEFAULT_PROFILE.name} - 링크 목록`,
  description: DEFAULT_PROFILE.bio,
};

export default function LinksPage() {
  return (
    <main className="flex flex-1 items-start justify-center overflow-x-hidden bg-background px-4 py-10 sm:py-16">
      <Card className="mx-auto w-full max-w-[420px]">
        <ProfileHeader profile={DEFAULT_PROFILE} />
        <CardContent className="sm:pb-10">
          <LinkList links={DUMMY_LINKS} />
        </CardContent>
      </Card>
    </main>
  );
}
