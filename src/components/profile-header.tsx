import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ProfileData } from "@/data/links";
import { cn } from "@/lib/utils";

interface ProfileHeaderProps {
  profile: ProfileData;
  photoURL?: string | null;
  className?: string;
}

export function ProfileHeader({
  profile,
  photoURL,
  className,
}: ProfileHeaderProps) {
  return (
    <CardHeader className={cn("items-center text-center sm:pt-10", className)}>
      <Avatar aria-hidden={!photoURL}>
        {photoURL ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photoURL}
            alt={profile.name}
            referrerPolicy="no-referrer"
            className="size-full object-cover"
          />
        ) : (
          <AvatarFallback>{profile.avatarText}</AvatarFallback>
        )}
      </Avatar>
      <CardTitle className="mt-2.5">{profile.name}</CardTitle>
      <CardDescription>{profile.bio}</CardDescription>
    </CardHeader>
  );
}
