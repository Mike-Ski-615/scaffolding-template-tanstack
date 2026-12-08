import { createFileRoute } from "@tanstack/react-router";

import { webAppManifest } from "#/features/pwa/manifest";

export const Route = createFileRoute("/manifest.webmanifest")({
  server: {
    handlers: {
      GET: () =>
        new Response(JSON.stringify(webAppManifest), {
          headers: {
            "Cache-Control": "public, max-age=3600",
            "Content-Type": "application/manifest+json; charset=utf-8",
          },
        }),
    },
  },
});
