import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";

import { colorScheme } from "#/lib/color-scheme";
import type { RouterContext } from "#/router-context";
import { Preferences, usePreference } from "@ui-sdk/react/preferences";
import { ToastRegion } from "@ui-sdk/react/toast";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no",
      },
      {
        name: "color-scheme",
        content: "light dark",
      },
      {
        title: "TanStack Chat",
      },
      {
        name: "apple-mobile-web-app-title",
        content: "TanStack Chat",
      },
      {
        name: "apple-mobile-web-app-capable",
        content: "yes",
      },
      {
        name: "apple-mobile-web-app-status-bar-style",
        content: "black-translucent",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/icons/icon.svg",
        type: "image/svg+xml",
      },
      {
        rel: "apple-touch-icon",
        href: "/icons/apple-touch-icon-180.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        rel: "manifest",
        href: "/manifest.webmanifest",
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const { resolved } = usePreference(colorScheme);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <meta
          key={resolved}
          name="theme-color"
          content={resolved === "dark" ? "#171717" : "#fafafa"}
        />
      </head>
      <body>
        <Preferences preferences={[colorScheme]}>
          {children}
          <ToastRegion />
        </Preferences>
        <Scripts />
      </body>
    </html>
  );
}
