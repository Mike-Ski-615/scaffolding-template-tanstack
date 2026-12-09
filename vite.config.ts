import { defineConfig } from 'vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import { colorScheme } from '#/lib/color-scheme'
import tailwindcss from '@tailwindcss/vite'
import { preferencesScript } from '@ui-sdk/core'
import viteReact from '@vitejs/plugin-react'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    // nitro(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    {
      name: "preferences-script",
      transformIndexHtml: () => [
        {
          tag: "script",
          children: preferencesScript([colorScheme]),
          injectTo: "head-prepend",
        },
      ],
    },
  ],
})

export default config
