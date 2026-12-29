"use client";

import * as React from "react";
import Link from "next/link";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";
import { Loader2 } from "lucide-react";
import { LinkList } from "@/components/link-list";
import { ProfileHeader } from "@/components/profile-header";
import { Card, CardContent } from "@/components/ui/card";
import type { LinkItem, ProfileData } from "@/data/links";
import { db } from "@/lib/firebase";

interface PublicProfileBoardProps {
  uid: string;
}

export function PublicProfileBoard({ uid }: PublicProfileBoardProps) {
  const [profile, setProfile] = React.useState<ProfileData | null>(null);
  const [photoURL, setPhotoURL] = React.useState<string | null>(null);
  const [links, setLinks] = React.useState<LinkItem[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;

    async function loadPublicPage() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const userDocRef = doc(db, "users", uid);
        const linksQuery = query(
          collection(db, "users", uid, "links"),
          orderBy("createdAt", "desc")
        );

        const [userSnap, linksSnap] = await Promise.all([
          getDoc(userDocRef),
          getDocs(linksQuery),
        ]);

        if (cancelled) {
          return;
        }

        const userData = userSnap.exists() ? userSnap.data() : null;
        const displayName =
          typeof userData?.displayName === "string" && userData.displayName.trim()
            ? userData.displayName.trim()
            : "MyLink 사용자";
        const avatarPhoto =
          typeof userData?.photoURL === "string" && userData.photoURL.trim()
            ? userData.photoURL
            : null;

        const loadedLinks: LinkItem[] = linksSnap.docs.map((item) => {
          const data = item.data();
          const createdAt =
            data.createdAt instanceof Timestamp
              ? data.createdAt.toDate().toISOString()
              : typeof data.createdAt === "string"
                ? data.createdAt
                : "";
          const updatedAt =
            data.updatedAt instanceof Timestamp
              ? data.updatedAt.toDate().toISOString()
              : typeof data.updatedAt === "string"
                ? data.updatedAt
                : undefined;

          return {
            id: item.id,
            title: typeof data.title === "string" ? data.title : "",
            url: typeof data.url === "string" ? data.url : "",
            createdAt,
            updatedAt,
          };
        });

        setProfile({
          name: displayName,
          bio: `@${displayName}`,
          avatarText: displayName.slice(0, 1).toUpperCase(),
        });
        setPhotoURL(avatarPhoto);
        setLinks(loadedLinks);
      } catch {
        if (!cancelled) {
          setErrorMessage(
            "프로필을 불러오지 못했습니다. Firestore 공개 조회 규칙을 확인해 주세요."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadPublicPage();

    return () => {
      cancelled = true;
    };
  }, [uid]);

  return (
    <Card className="mx-auto w-full max-w-[420px] gap-0 overflow-hidden">
      {isLoading ? (
        <CardContent className="flex items-center justify-center gap-2 py-16 text-[13px] text-muted-foreground">
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          <span>페이지를 불러오는 중...</span>
        </CardContent>
      ) : errorMessage ? (
        <CardContent className="space-y-3 py-12 text-center">
          <p className="text-[14px] font-semibold text-foreground">
            페이지를 표시할 수 없습니다
          </p>
          <p className="text-[12px] leading-[18px] text-muted-foreground">
            {errorMessage}
          </p>
        </CardContent>
      ) : (
        <>
          {profile && <ProfileHeader profile={profile} photoURL={photoURL} />}
          <CardContent className="pb-6 sm:pb-8">
            {links.length === 0 ? (
              <p className="py-6 text-center text-[13px] text-muted-foreground">
                등록된 링크가 없습니다.
              </p>
            ) : (
              <LinkList links={links} showActions={false} />
            )}
          </CardContent>
        </>
      )}

      <div className="border-t border-border bg-muted/60 px-4 py-3 text-center">
        <Link
          href="/"
          className="text-[12px] font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          나도 MyLink 만들기
        </Link>
      </div>
    </Card>
  );
}
