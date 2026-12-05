
import UserAvatar from "#/components/auth/user-avatar";
import { authClient } from "#/lib/auth/auth-client";

export default function SettingsSidebarProfile() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <header className="flex h-16 shrink-0 items-center gap-2 border-b px-3">
        <div className="size-8 animate-pulse rounded-full bg-muted" />
        <div className="grid min-w-0 flex-1 gap-1.5">
          <div className="h-3 w-20 animate-pulse rounded-md bg-muted" />
          <div className="h-2.5 w-28 animate-pulse rounded-md bg-muted" />
        </div>
      </header>
    );
  }

  if (!session?.user) {
    return null;
  }

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b px-3">
      <UserAvatar user={session.user} />
      <div className="grid min-w-0 flex-1 text-left">
        <span className="truncate text-sm leading-5 font-semibold text-foreground">
          {session.user.name}
        </span>
        <span className="truncate text-sm leading-5 font-medium text-muted-foreground">
          {session.user.email}
        </span>
      </div>
    </header>
  );
}
