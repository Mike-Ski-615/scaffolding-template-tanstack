import UserAvatar from "#/components/auth/user-avatar";
import { getSession } from "#/lib/auth/auth.functions";
import { Button } from "@ui-sdk/react/button";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/authenticated")({
  loader: async () => {
    const session = await getSession();

    if (!session?.user) {
      throw redirect({
        to: "/auth/login",
      });
    }

    return { user: session.user };
  },
  component: AuthenticatedPage,
});

function AuthenticatedPage() {
  const session = Route.useLoaderData();

  return (
    <main className="min-h-svh px-4 py-10">
      <section className="mx-auto w-full max-w-2xl rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <UserAvatar user={session.user} />
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-success">
                <ShieldCheck className="size-4" />
                身份验证通过
              </div>
              <h1 className="truncate text-2xl leading-8 font-semibold">
                {session.user.name}
              </h1>
              <p className="truncate text-sm text-muted-foreground">
                {session.user.email}
              </p>
            </div>
          </div>

          <dl className="grid gap-4 border-y py-5 sm:grid-cols-2">
            <div className="min-w-0">
              <dt className="text-sm font-medium text-muted-foreground">
                用户 ID
              </dt>
              <dd className="mt-1 truncate font-mono text-sm">
                {session.user.id}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-sm font-medium text-muted-foreground">
                会话 ID
              </dt>
              <dd className="mt-1 truncate font-mono text-sm">
                {session.user.id}
              </dd>
            </div>
          </dl>

          <div>
            <Button render={<Link to="/" />}>
              <ArrowLeft aria-hidden="true" />
              返回首页
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
