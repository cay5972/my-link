import { PublicProfileBoard } from "@/components/public-profile-board";

interface PublicProfilePageProps {
  params: Promise<{ uid: string }>;
}

export default async function PublicProfilePage({
  params,
}: PublicProfilePageProps) {
  const { uid } = await params;

  return (
    <main className="flex flex-1 items-start justify-center overflow-x-hidden bg-background px-4 py-10 sm:py-16">
      <PublicProfileBoard uid={uid} />
    </main>
  );
}
