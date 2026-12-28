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
  className?: string;
}

export function ProfileHeader({ profile, className }: ProfileHeaderProps) {
  return (
    <CardHeader className={cn("items-center text-center sm:pt-10", className)}>
      <Avatar aria-hidden="true">
        <AvatarFallback>{profile.avatarText}</AvatarFallback>
      </Avatar>
      <CardTitle className="mt-2.5">{profile.name}</CardTitle>
      <CardDescription>{profile.bio}</CardDescription>
    </CardHeader>
  );
}
